// api/creatives.js
const BASE_URL = "https://api.airtable.com/v0";

function toNumber(v) {
  if (v == null) return 0;
  if (typeof v === "number") return Number.isFinite(v) ? v : 0;
  const s = String(v).replace(/€/g, "").replace(/,/g, "").trim();
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}

async function fetchAllRecords({ token, baseId, table }) {
  const all = [];
  let offset;

  do {
    const url = new URL(`${BASE_URL}/${baseId}/${encodeURIComponent(table)}`);
    url.searchParams.set("pageSize", "100");
    if (offset) url.searchParams.set("offset", offset);

    const r = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await r.json();
    if (!r.ok) {
      throw new Error(
        data?.error?.message || data?.error || `Airtable error (${r.status})`
      );
    }

    all.push(...(data.records || []));
    offset = data.offset;
  } while (offset);

  return all;
}

function groupByCID(records, fieldMap) {
  // fieldMap: { cid, spend, installs, trials, impressions, clicks, ctrPct, statusField }
  const by = new Map();

  for (const rec of records) {
    const f = rec.fields || {};
    const cid = f[fieldMap.cid];
    if (!cid) continue;

    const spend = toNumber(f[fieldMap.spend]);
    const installs = toNumber(f[fieldMap.installs]);
    const trials = toNumber(f[fieldMap.trials]);

    const impressions = toNumber(f[fieldMap.impressions]);
    let clicks = toNumber(f[fieldMap.clicks]);

    // Airtable "CTR (all)" in your dumps is a PERCENT number (e.g. 1.87 means 1.87%)
    const ctrPct = toNumber(f[fieldMap.ctrPct]); // percent value, not decimal
    // If clicks missing but we have CTR% + impressions, derive clicks
    if (clicks === 0 && impressions > 0 && ctrPct > 0) {
      clicks = (ctrPct / 100) * impressions;
    }

    const statusRaw = f[fieldMap.statusField];

    if (!by.has(cid)) {
      by.set(cid, {
        cid,
        spend: 0,
        installs: 0,
        trials: 0,
        impressions: 0,
        clicks: 0,
        // for weighted CTR fallback when clicks/impressions not directly present
        ctrImpressionsWeight: 0,
        ctrPctWeightedSum: 0,
        statusRawValues: new Set(),
      });
    }

    const agg = by.get(cid);
    agg.spend += spend;
    agg.installs += installs;
    agg.trials += trials;

    agg.impressions += impressions;
    agg.clicks += clicks;

    // Weighted CTR% fallback
    if (impressions > 0 && ctrPct > 0) {
      agg.ctrImpressionsWeight += impressions;
      agg.ctrPctWeightedSum += ctrPct * impressions;
    }

    if (statusRaw) agg.statusRawValues.add(String(statusRaw));
  }

  return Array.from(by.values()).map((x) => {
    // Prefer clicks/impressions if we have it
    let ctr = null;
    if (x.impressions > 0 && x.clicks > 0) {
      ctr = x.clicks / x.impressions; // decimal
    } else if (x.ctrImpressionsWeight > 0) {
      // fallback: weighted average of CTR% → convert to decimal
      const avgCtrPct = x.ctrPctWeightedSum / x.ctrImpressionsWeight;
      ctr = avgCtrPct / 100;
    }

    return {
      cid: x.cid,
      spend: x.spend,
      cpi: x.installs > 0 ? x.spend / x.installs : null,
      cpt: x.trials > 0 ? x.spend / x.trials : null,
      ctr,
      statusRaw: Array.from(x.statusRawValues),
    };
  });
}

function statusFromAdDelivery(values = []) {
  const joined = values.join(" | ").toLowerCase();
  if (!joined) return "Evergreen";
  if (joined.includes("inactive") || joined.includes("not_delivering")) return "Paused";
  if (joined.includes("active")) return "Evergreen";
  return "Evergreen";
}

export default async function handler(req, res) {
  try {
    const token = process.env.AIRTABLE_TOKEN;
    const baseId = process.env.AIRTABLE_BASE_ID_UA;

    if (!token || !baseId) {
      return res.status(500).json({
        error: "Missing AIRTABLE_TOKEN or AIRTABLE_BASE_ID_UA",
      });
    }

    const TEST_TABLE = "Meta test data dump";
    const EVERGREEN_TABLE = "Meta evergreen data dump";

    const testFields = {
      cid: "CID",
      spend: "Amount spent (EUR)",
      installs: "App installs",
      trials: "Trials started",
      impressions: "Impressions",
      clicks: "Clicks (all)",
      ctrPct: "CTR (all)",
      statusField: "Ad delivery",
    };

    const evergreenFields = {
      cid: "CID",
      spend: "Spent",
      installs: "App installs",
      trials: "Trials",
      impressions: "Impressions",
      clicks: "Clicks (all)",
      ctrPct: "CTR (all)",
      statusField: "Ad delivery",
    };

    const [testRecs, evergreenRecs] = await Promise.all([
      fetchAllRecords({ token, baseId, table: TEST_TABLE }),
      fetchAllRecords({ token, baseId, table: EVERGREEN_TABLE }),
    ]);

    const testAgg = groupByCID(testRecs, testFields);
    const evergreenAgg = groupByCID(evergreenRecs, evergreenFields);

    const testMap = new Map(testAgg.map((r) => [r.cid, r]));
    const evergreenMap = new Map(evergreenAgg.map((r) => [r.cid, r]));

    const allCids = new Set([...testMap.keys(), ...evergreenMap.keys()]);

    const out = Array.from(allCids).map((cid) => {
      const t = testMap.get(cid);
      const e = evergreenMap.get(cid);

      return {
        cid,
        spend: (t?.spend || 0) + (e?.spend || 0),
        cpt: e?.cpt ?? t?.cpt ?? null,
        currentCpi: e?.cpi ?? null,
        testCpi: t?.cpi ?? null,
        currentCtr: e?.ctr ?? null,
        testCtr: t?.ctr ?? null,
        status: e
          ? statusFromAdDelivery(e.statusRaw)
          : t
          ? statusFromAdDelivery(t.statusRaw)
          : "Evergreen",
        source: e && t ? "mixed" : e ? "evergreen" : "test",
      };
    });

    out.sort((a, b) => (b.spend || 0) - (a.spend || 0));
    return res.status(200).json(out);
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
}