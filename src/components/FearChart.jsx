import { fmt } from "../features/dashboard/data";
import EmptyNote from "./EmptyNote";

const W = 600,
  H = 220,
  PX = 34,
  PT = 16,
  PB = 28;

function smooth(p) {
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i],
      p1 = p[i],
      p2 = p[i + 1],
      p3 = p[i + 2] || p2;
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export default function FearChart({ attempts, aiSummary }) {
  const has = attempts.length > 0;
  const x = (i) =>
    PX +
    (attempts.length === 1
      ? (W - 2 * PX) / 2
      : (i / (attempts.length - 1)) * (W - 2 * PX));
  const y = (v) => PT + (1 - v / 10) * (H - PT - PB);
  const pts = attempts.map((a, i) => [x(i), y(a.fearScore)]);
  const line = has && pts.length > 1 ? smooth(pts) : "";
  const area =
    line && `${line} L${pts.at(-1)[0]},${H - PB} L${pts[0][0]},${H - PB} Z`;

  return (
    <section
      id="chart"
      className="bg-wash rounded-panel p-6 pb-5 relative border border-white/60 lg:col-span-2 scroll-mt-6"
    >
      <header className="flex items-center justify-between mb-1">
        <h2 className="text-lg font-bold text-ink">درجة الخوف عبر المحاولات</h2>
        <span className="text-xs text-muted">
          كل نقطة = محاولة مسجّلة (من 10)
        </span>
      </header>
      {!has ? (
        <EmptyNote>
          لا توجد محاولات مسجّلة بعد. ستظهر هنا درجة الخوف بعد أول محاولة في
          سلّم التعرّض.
        </EmptyNote>
      ) : (
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto"
          role="img"
          aria-label={`درجة الخوف في ${attempts.length} محاولات، آخرها ${attempts.at(-1).fearScore} من 10`}
        >
          <defs>
            <linearGradient id="fa" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0"
                stopColor="var(--color-mist)"
                stopOpacity=".55"
              />
              <stop offset="1" stopColor="var(--color-mist)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 5, 10].map((g) => (
            <g key={g}>
              <line
                x1={PX}
                x2={W - PX}
                y1={y(g)}
                y2={y(g)}
                stroke="var(--color-tint)"
                strokeDasharray="3 5"
              />
              <text
                x={PX - 8}
                y={y(g) + 4}
                fontSize="11"
                textAnchor="end"
                fill="var(--color-muted)"
              >
                {g}
              </text>
            </g>
          ))}
          {area && <path d={area} fill="url(#fa)" />}
          {line && (
            <path
              d={line}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength="1"
              className="chart-line"
            />
          )}
          {pts.map((p, i) => (
            <g key={i}>
              <circle
                cx={p[0]}
                cy={p[1]}
                r="5"
                fill="var(--color-wash)"
                stroke="var(--color-primary)"
                strokeWidth="2.5"
              >
                <title>{`${fmt(attempts[i].date)} — ${attempts[i].fearScore} من 10`}</title>
              </circle>
              <text
                x={p[0]}
                y={H - 8}
                fontSize="11"
                textAnchor="middle"
                fill="var(--color-muted)"
              >
                {fmt(attempts[i].date)}
              </text>
            </g>
          ))}
        </svg>
      )}
      {aiSummary && (
        <p className="rise mt-2 bg-tint/60 rounded-2xl p-3 text-xs leading-6 text-ink">
          <b className="block mb-0.5 text-primary">ملخص آلي</b>
          {aiSummary}
        </p>
      )}
    </section>
  );
}
