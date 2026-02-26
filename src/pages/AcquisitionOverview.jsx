import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ArrowRight, ImageIcon } from "lucide-react";

function fmtMoneyEUR(n) {
  if (n == null) return "—";
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

function fmtPct1(n) {
  if (n == null) return "—";
  const x = Number(n);
  if (!Number.isFinite(x)) return "—";
  return `${(x * 100).toFixed(1)}%`;
}

function fmtNum2(n) {
  if (n == null) return "—";
  const x = Number(n);
  return Number.isFinite(x) ? x.toFixed(2) : "—";
}

function creativeIdNumber(cid) {
  if (!cid) return "";
  return String(cid).replace(/^CID_?/i, "");
}

// v1 scoring (same as before)
function scoreCreative({ share, cpt }) {
  const s = Number(share);
  const c = Number(cpt);

  if (!Number.isFinite(s) || s <= 0) return { score: 1, label: "Lost cause" };
  if (s < 0.01) return { score: 1, label: "Lost cause" };

  if (!Number.isFinite(c)) return { score: 2, label: "Benchwarmer" };

  if (s >= 0.2 && c <= 15) return { score: 5, label: "All star" };
  if (s >= 0.1 && c <= 18) return { score: 4, label: "Breakout" };
  if (s >= 0.01 && c <= 19) return { score: 3, label: "Supporter" };

  return { score: 2, label: "Benchwarmer" };
}

function deltaClass(n, { invertGood = false } = {}) {
  const good = invertGood ? n < 0 : n >= 0;
  return good ? "text-green-600" : "text-red-600";
}

function fmtDeltaPct(n) {
  const x = Number(n);
  if (!Number.isFinite(x)) return "—";
  return `${x > 0 ? "+" : ""}${x.toFixed(1)}%`;
}

function AcquisitionOverview({ setCurrentPage }) {
  const [summary] = useState({
    totalSpend: 8432,
    totalSpendDeltaPct: 6.8,
    roas: 1.02,
    roasDeltaPct: -3.1,
    cpi: { current: 4.43, goal: 2 },
    cpt: { current: 5.12, goal: 3 },
  });

  const deltaClassSimple = (n) => (n >= 0 ? "text-green-600" : "text-red-600");
  const fmtDeltaSimple = (n) => `${n > 0 ? "+" : ""}${n}%`;

  const [creatives, setCreatives] = useState([]);
  const [loadingCreatives, setLoadingCreatives] = useState(true);
  const [creativesError, setCreativesError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoadingCreatives(true);
        setCreativesError("");
        const r = await fetch("/api/creatives");
        const data = await r.json();
        if (!r.ok) throw new Error(data?.error || "Failed to load creatives");
        setCreatives(Array.isArray(data) ? data : []);
      } catch (e) {
        setCreativesError(String(e.message || e));
        setCreatives([]);
      } finally {
        setLoadingCreatives(false);
      }
    })();
  }, []);

  const creativeRows = useMemo(() => {
    const totalSpend = creatives.reduce((sum, c) => sum + (Number(c.spend) || 0), 0);

    return creatives
      .map((c) => {
        const spend = Number(c.spend) || 0;
        const share = totalSpend > 0 ? spend / totalSpend : 0;
        const cpt = c.cpt ?? null;

        const scored = scoreCreative({ share, cpt });

        return {
          cid: c.cid,
          creativeId: creativeIdNumber(c.cid),
          spend,
          share,
          cpt,
          score: scored.score,
          scoreLabel: scored.label,
          // mocked deltas for now
          spendDeltaPct: 12.4,
          cpaDeltaPct: -8.1,
        };
      })
      .sort((a, b) => b.spend - a.spend);
  }, [creatives]);

  const totalAdsScored = creativeRows.length;
  const successCount = creativeRows.filter((r) => r.score >= 3 && r.score <= 5).length;
  const successRate = totalAdsScored > 0 ? successCount / totalAdsScored : 0;

  return (
    <div className="p-8 space-y-6">
      {/* Acquisition Summary */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-6">Acquisition Summary</h2>
        <div className="grid grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-500 mb-2">Total Spend</p>
            <p className="text-3xl font-bold text-gray-800">${summary.totalSpend}</p>
            <p className={`text-sm mt-1 ${deltaClassSimple(summary.totalSpendDeltaPct)}`}>
              Δ {fmtDeltaSimple(summary.totalSpendDeltaPct)} vs prev
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">ROAS</p>
            <p className="text-3xl font-bold text-gray-800">{summary.roas}</p>
            <p className={`text-sm mt-1 ${deltaClassSimple(summary.roasDeltaPct)}`}>
              Δ {fmtDeltaSimple(summary.roasDeltaPct)} vs prev
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">CPI</p>
            <p className="text-sm text-gray-600">
              Current:{" "}
              <span className="text-xl font-bold text-red-500">${summary.cpi.current}</span>
            </p>
            <p className="text-sm text-gray-600">
              Goal: <span className="font-semibold">${summary.cpi.goal}</span>
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">CPT</p>
            <p className="text-sm text-gray-600">
              Current:{" "}
              <span className="text-xl font-bold text-red-500">${summary.cpt.current}</span>
            </p>
            <p className="text-sm text-gray-600">
              Goal: <span className="font-semibold">${summary.cpt.goal}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Total Creative Ads Scored section — hidden */}
      {/*
      <div className="bg-white rounded-lg shadow p-6">...</div>
      */}

      {/* Creative Ad Performance */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-start justify-between gap-6 mb-4">
          <div>
            <h2 className="text-lg font-semibold">Creative Ad Performance</h2>

            <div className="mt-3 flex items-end gap-12">
              <div>
                <p className="text-xs text-gray-500">Total Ads Scored</p>
                <p className="text-5xl font-bold text-gray-900 leading-none">
                  {totalAdsScored}
                </p>
              </div>

              <div className="pb-1">
                <p className="text-xs text-gray-500">Creative Success Rate</p>
                <p className="text-xl font-semibold text-gray-900">
                  {fmtPct1(successRate)}
                  <span className="text-sm text-gray-500 font-normal ml-2">
                    {successCount} ads scored 3–5
                  </span>
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage("acquisition-creatives")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 h-10"
            type="button"
          >
            View all creatives
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loadingCreatives && <div className="text-sm text-gray-500">Loading…</div>}
        {creativesError && <div className="text-sm text-red-600">{creativesError}</div>}

        {!loadingCreatives && !creativesError && (
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b">
                <th className="pb-3">Creative ID</th>
                <th className="pb-3">Preview</th>
                <th className="pb-3">Total Spend</th>
                <th className="pb-3">Share of Spend</th>
                <th className="pb-3">CPT</th>
                <th className="pb-3">Δ vs prev</th>
                <th className="pb-3">
                  <div className="flex items-center gap-1">
                    Score
                    <ChevronDown className="w-4 h-4 text-blue-600" />
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              {creativeRows.slice(0, 50).map((row, i) => (
                <tr
                  key={`${row.cid}-${i}`}
                  className={`border-b ${i % 2 === 0 ? "bg-blue-50" : ""}`}
                >
                  <td className="py-3 font-medium">{row.creativeId}</td>

                  <td className="py-3">
                    <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                      <ImageIcon className="w-4 h-4 text-gray-400" />
                    </div>
                  </td>

                  <td className="py-3">{fmtMoneyEUR(row.spend)}</td>
                  <td className="py-3">{fmtPct1(row.share)}</td>
                  <td className="py-3">{fmtNum2(row.cpt)}</td>

                  {/* mocked deltas – better alignment */}
                  <td className="py-3">
                    <div className="text-xs space-y-1 max-w-[140px]">
                      <div className="grid grid-cols-[70px_1fr] items-center">
                        <span className="text-gray-500">Spend Δ</span>
                        <span className={`font-semibold text-right pr-2 ${deltaClass(row.spendDeltaPct)}`}>
                          {fmtDeltaPct(row.spendDeltaPct)}
                        </span>
                      </div>
                      <div className="grid grid-cols-[70px_1fr] items-center">
                        <span className="text-gray-500">CPA Δ</span>
                        <span
                          className={`font-semibold text-right pr-2 ${deltaClass(row.cpaDeltaPct, {
                            invertGood: true,
                          })}`}
                        >
                          {fmtDeltaPct(row.cpaDeltaPct)}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 font-semibold" title={row.scoreLabel}>
                    {row.score}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loadingCreatives && !creativesError && creativeRows.length > 50 && (
          <p className="text-xs text-gray-500 mt-3">Showing top 50 by spend.</p>
        )}
      </div>
    </div>
  );
}

export default AcquisitionOverview;