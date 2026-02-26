import { TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

function formatMoneyEUR(n) {
  if (n == null) return "—";
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatNumber2(n) {
  if (n == null) return "—";
  const x = Number(n);
  return Number.isFinite(x) ? x.toFixed(2) : "—";
}

function formatPercent(n) {
  if (n == null) return "—";
  const x = Number(n);
  return Number.isFinite(x) ? `${(x * 100).toFixed(2)}%` : "—";
}

function badgeForStatus(status) {
  const s = (status || "").toLowerCase();
  if (s.includes("paused")) return { text: "Paused", className: "bg-gray-600" };
  return { text: "Evergreen", className: "bg-green-500" };
}

function AcquisitionCreatives() {
  const [creatives, setCreatives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const r = await fetch("/api/creatives");
        const data = await r.json();
        if (!r.ok) throw new Error(data?.error || "Failed to load creatives");
        setCreatives(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(String(e.message || e));
        setCreatives([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6" />
        <h1 className="text-2xl font-semibold text-gray-800">
          Acquisition - Creatives
        </h1>
      </div>

      {loading && <div className="text-sm text-gray-500 mb-4">Loading…</div>}
      {error && <div className="text-sm text-red-600 mb-4">{error}</div>}

      <div className="grid grid-cols-4 gap-6">
        {creatives.map((creative) => {
          const badge = badgeForStatus(creative.status);

          return (
            <div
              key={creative.cid}
              className="bg-white rounded-lg shadow overflow-hidden"
            >
              <div className="relative">
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-2 py-1 ${badge.className} text-white text-xs rounded-full`}
                  >
                    ● {badge.text}
                  </span>
                </div>

                <div className="w-full h-48 bg-gradient-to-br from-purple-900 via-purple-600 to-cyan-400 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-6xl mb-2">👤</div>
                    <p className="text-lg font-bold">{creative.cid}</p>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between mb-3">
                  <div>
                    <p className="text-xs text-gray-500">Spend</p>
                    <p className="font-semibold">
                      {formatMoneyEUR(creative.spend)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">CPT</p>
                    <p className="font-semibold">{formatNumber2(creative.cpt)}</p>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Latest CPI</span>
                    <span>{formatNumber2(creative.currentCpi)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Test CPI</span>
                    <span>{formatNumber2(creative.testCpi)}</span>
                  </div>

                  <div className="pt-1" />

                  <div className="flex justify-between">
                    <span className="text-gray-500">Latest CTR</span>
                    <span>{formatPercent(creative.currentCtr)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Test CTR</span>
                    <span>{formatPercent(creative.testCtr)}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AcquisitionCreatives;