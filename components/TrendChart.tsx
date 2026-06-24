interface TrendChartProps {
  // unique id for the gradient def, required to avoid collisions
  gid: string;
  // actual data points
  data: number[];
  // optional dashed forecast continuation
  forecast?: number[];
  className?: string;
}

const W = 320;
const H = 90;
const PAD_X = 4;
const PAD_Y = 10;

function scalePoints(values: number[], min: number, max: number, count: number) {
  const span = max - min || 1;
  const stepX = (W - PAD_X * 2) / (count - 1);
  return values.map((v, i) => {
    const x = PAD_X + i * stepX;
    const y = PAD_Y + (H - PAD_Y * 2) * (1 - (v - min) / span);
    return { x, y };
  });
}

export default function TrendChart({
  gid,
  data,
  forecast,
  className,
}: TrendChartProps) {
  const all = forecast ? [...data, ...forecast] : data;
  const min = Math.min(...all);
  const max = Math.max(...all);
  const totalCount = all.length;

  // actual points occupy the first data.length slots of the full timeline
  const actualPts = scalePoints(data, min, max, totalCount).slice(0, data.length);

  const linePath = actualPts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const last = actualPts[actualPts.length - 1];
  const first = actualPts[0];
  const areaPath = `${linePath} L${last.x.toFixed(1)} ${H - PAD_Y} L${first.x.toFixed(
    1
  )} ${H - PAD_Y} Z`;

  // forecast path: continue from the last actual point through the forecast pts
  let forecastPath = "";
  if (forecast && forecast.length) {
    const fullPts = scalePoints(all, min, max, totalCount);
    const tail = fullPts.slice(data.length - 1); // include last actual as anchor
    forecastPath = tail
      .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className={className ?? "h-[90px] w-full"}
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`area-${gid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* thin baseline */}
      <line
        x1={PAD_X}
        y1={H - PAD_Y}
        x2={W - PAD_X}
        y2={H - PAD_Y}
        stroke="var(--line)"
        strokeWidth="1"
      />

      {/* area fill */}
      <path d={areaPath} fill={`url(#area-${gid})`} />

      {/* actual line */}
      <path
        d={linePath}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* dashed forecast continuation */}
      {forecastPath && (
        <path
          d={forecastPath}
          fill="none"
          stroke="var(--muted)"
          strokeWidth="2"
          strokeDasharray="4 4"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      )}

      {/* last actual point dotted (filled dot) */}
      <circle cx={last.x} cy={last.y} r="4" fill="var(--accent)" />
    </svg>
  );
}
