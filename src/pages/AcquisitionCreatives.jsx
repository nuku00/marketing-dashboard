import { TrendingUp, X, Pause, Play } from "lucide-react";
import { useEffect, useState, useRef } from "react";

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

// "CID_19" -> "19", "CID 19" -> "19", "19" -> "19"
function cidShort(cid) {
  if (!cid) return "—";
  const m = String(cid).match(/(\d+)/);
  return m ? m[1] : String(cid);
}

// Prefer 9x16, else 1x1, else first.
function pickPreferredAttachment(attachments = []) {
  if (!Array.isArray(attachments) || attachments.length === 0) return null;

  const filename = (a) => String(a?.filename || "").toLowerCase();

  const isPortrait = (a) => {
    const f = filename(a);
    return (
      f.includes("9x16") ||
      f.includes("1080x1920") ||
      f.includes("portrait")
    );
  };

  const isSquare = (a) => {
    const f = filename(a);
    return f.includes("1x1") || f.includes("1080x1080") || f.includes("square");
  };

  const portrait = attachments.find(isPortrait);
  if (portrait) return { att: portrait, kind: "portrait" };

  const square = attachments.find(isSquare);
  if (square) return { att: square, kind: "square" };

  return { att: attachments[0], kind: "other" };
}

function isVideo(att) {
  const t = String(att?.type || "").toLowerCase();
  if (t.startsWith("video/")) return true;
  const f = String(att?.filename || "").toLowerCase();
  return (
    f.endsWith(".mp4") ||
    f.endsWith(".mov") ||
    f.endsWith(".webm") ||
    f.endsWith(".m4v")
  );
}

function getPreviewUrl(att) {
  return att?.thumbnails?.large?.url || att?.thumbnails?.full?.url || att?.url || null;
}

function PreviewModal({ open, onClose, att, title }) {
  if (!open || !att) return null;

  const url = getPreviewUrl(att);
  const video = isVideo(att);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{title}</p>
            <p className="text-xs text-gray-500 truncate">{att.filename}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
            aria-label="Close preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-black flex items-center justify-center">
          {url ? (
            video ? (
              <video
                src={url}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[75vh] object-contain"
              />
            ) : (
              <img
                src={url}
                alt={title}
                className="w-full max-h-[75vh] object-contain"
              />
            )
          ) : (
            <div className="text-white p-8">No preview URL available.</div>
          )}
        </div>
      </div>
    </div>
  );
}

// Small preview component: click play/pause, no autoplay
function VideoPreview({ url, mediaFitClass }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggle = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const v = videoRef.current;
    if (!v) return;

    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        src={url}
        className={`w-full h-full ${mediaFitClass}`}
        muted
        playsInline
        loop
      />

      <button
        onClick={toggle}
        className="absolute bottom-3 left-3 z-10 px-2 py-2 rounded-lg bg-black/40 text-white hover:bg-black/55 backdrop-blur"
        aria-label={isPlaying ? "Pause preview" : "Play preview"}
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>
    </div>
  );
}

function AcquisitionCreatives() {
  const [creatives, setCreatives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalAtt, setModalAtt] = useState(null);
  const [modalTitle, setModalTitle] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");

        const r = await fetch("/api/creatives");
        const data = await r.json();

        // Supports either array response OR {debug, data}
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.data)
          ? data.data
          : [];

        if (!r.ok) throw new Error(data?.error || "Failed to load creatives");
        setCreatives(list);
      } catch (e) {
        setError(String(e.message || e));
        setCreatives([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const onOpenPreview = (att, title) => {
    setModalAtt(att);
    setModalTitle(title);
    setModalOpen(true);
  };

  const onClosePreview = () => {
    setModalOpen(false);
    setModalAtt(null);
    setModalTitle("");
  };

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6" />
        <h1 className="text-2xl font-semibold text-gray-800">Acquisition - Creatives</h1>
      </div>

      {loading && <div className="text-sm text-gray-500 mb-4">Loading…</div>}
      {error && <div className="text-sm text-red-600 mb-4">{error}</div>}

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {creatives.map((creative) => {
          const badge = badgeForStatus(creative.status);

          const pick = pickPreferredAttachment(creative.attachments);
          const att = pick?.att || null;
          const kind = pick?.kind || "other";
          const url = att ? getPreviewUrl(att) : null;
          const video = att ? isVideo(att) : false;

          // square inside frame
          const mediaFitClass = kind === "square" ? "object-contain p-6" : "object-cover";
          const title = `Creative ${cidShort(creative.cid)}`;

          return (
            <div key={creative.cid} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="relative">
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2 py-1 bg-black/40 text-white text-xs rounded-full backdrop-blur">
                    {cidShort(creative.cid)}
                  </span>
                </div>

                <div className="absolute top-3 right-3 z-10">
                  <span className={`px-2 py-1 ${badge.className} text-white text-xs rounded-full`}>
                    ● {badge.text}
                  </span>
                </div>

                {/* Clicking the frame opens the big modal; play/pause button is separate */}
                <button
                  type="button"
                  onClick={() => att && onOpenPreview(att, title)}
                  className="w-full block text-left"
                  aria-label={att ? "Open creative preview" : "No creative preview"}
                >
                  <div className="w-full h-52 bg-gradient-to-br from-purple-900 via-purple-600 to-cyan-400 overflow-hidden flex items-center justify-center">
                    {att && url ? (
                      video ? (
                        <VideoPreview url={url} mediaFitClass={mediaFitClass} />
                      ) : (
                        <img
                          src={url}
                          alt={title}
                          className={`w-full h-full ${mediaFitClass}`}
                        />
                      )
                    ) : (
                      <div className="text-white text-center px-4">
                        <div className="text-5xl mb-2">👤</div>
                        <p className="text-sm font-semibold opacity-90">No preview yet</p>
                      </div>
                    )}
                  </div>
                </button>
              </div>

              <div className="p-3">
                <div className="flex justify-between mb-3">
                  <div>
                    <p className="text-xs text-gray-500">Spend</p>
                    <p className="font-semibold">{formatMoneyEUR(creative.spend)}</p>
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

      <PreviewModal open={modalOpen} onClose={onClosePreview} att={modalAtt} title={modalTitle} />
    </div>
  );
}

export default AcquisitionCreatives;