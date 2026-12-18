import type { ArtKind, Palette } from "@/content/site";

/**
 * Generated editorial imagery. Each project gets crisp, resolution-independent
 * compositions drawn from its palette — no network images, zero layout shift.
 * Swap for <Image> with your own shots when you have them (see README).
 */
type Props = {
  kind: ArtKind;
  palette: Palette;
  label: string;
  seed?: number;
  /** "wide" fills 16:10 frames; "tall" letterboxes the composition for portrait frames */
  shape?: "wide" | "tall";
  className?: string;
};

const W = 1600;
const H = 1000;

export function Artwork({ kind, palette, label, seed = 0, shape = "wide", className }: Props) {
  const p = palette;
  const tall = shape === "tall";
  const vw = tall ? 1200 : W;
  const vh = tall ? 1500 : H;
  const inner = tall ? "translate(0 375) scale(0.75)" : undefined;
  return (
    <svg
      viewBox={`0 0 ${vw} ${vh}`}
      role="img"
      aria-label={label}
      className={className}
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width={vw} height={vh} fill={p.field} />
      <g transform={inner}>
      {kind === "app" && <App p={p} seed={seed} />}
      {kind === "dashboard" && <Dashboard p={p} seed={seed} />}
      {kind === "identity" && <Identity p={p} label={label} />}
      {kind === "swatches" && <Swatches p={p} />}
      {kind === "poster" && <Posters p={p} label={label} />}
      {kind === "pattern" && <Pattern p={p} seed={seed} />}
      {kind === "type" && <TypeSpecimen p={p} />}
      </g>
    </svg>
  );
}

/* deterministic pseudo-random so server and client render identically */
const rand = (n: number) => {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

function Phone({ x, y, p, variant }: { x: number; y: number; p: Palette; variant: number }) {
  const w = 340;
  const h = 700;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={52} fill={p.ink} />
      <rect x={10} y={10} width={w - 20} height={h - 20} rx={44} fill={p.soft} />
      <rect x={w / 2 - 50} y={26} width={100} height={28} rx={14} fill={p.ink} />
      <rect x={36} y={86} width={120} height={14} rx={7} fill={p.ink} opacity={0.5} />
      <rect x={36} y={112} width={220} height={30} rx={8} fill={p.ink} />
      {variant === 0 ? (
        <>
          {/* conditions band */}
          <rect x={36} y={176} width={w - 72} height={160} rx={22} fill={p.field} />
          <path
            d={`M56 300 C 110 220, 150 210, 190 250 S 260 300, 284 214`}
            stroke={p.accent}
            strokeWidth={8}
            fill="none"
            strokeLinecap="round"
          />
          <rect x={56} y={196} width={90} height={12} rx={6} fill={p.ink} opacity={0.6} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={36} y={364 + i * 78} width={w - 72} height={64} rx={16} fill={p.field} opacity={0.9 - i * 0.12} />
              <circle cx={72} cy={396 + i * 78} r={14} fill={p.accent} opacity={1 - i * 0.2} />
              <rect x={100} y={388 + i * 78} width={110 + i * 14} height={14} rx={7} fill={p.ink} opacity={0.55} />
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x={36} y={176} width={w - 72} height={300} rx={22} fill={p.accent} />
          <circle cx={w / 2} cy={326} r={70} fill={p.soft} opacity={0.5} />
          <rect x={36} y={500} width={w - 72} height={18} rx={9} fill={p.ink} opacity={0.6} />
          <rect x={36} y={530} width={180} height={18} rx={9} fill={p.ink} opacity={0.35} />
          <rect x={36} y={600} width={w - 72} height={56} rx={28} fill={p.ink} />
        </>
      )}
    </g>
  );
}

function App({ p, seed }: { p: Palette; seed: number }) {
  return (
    <g>
      <circle cx={1180} cy={260} r={420} fill={p.soft} opacity={0.6} />
      <Phone x={470 + (seed % 2) * 40} y={190} p={p} variant={0} />
      <Phone x={850 + (seed % 2) * 40} y={130} p={p} variant={1} />
    </g>
  );
}

function Dashboard({ p, seed }: { p: Palette; seed: number }) {
  const bars = Array.from({ length: 18 }, (_, i) => 60 + rand(i + seed * 7) * 200);
  return (
    <g transform="translate(80 60)">
      <rect width={1440} height={900} rx={24} fill={p.ink} opacity={0.08} transform="translate(18 22)" />
      <rect width={1440} height={900} rx={24} fill="#fff" opacity={0.96} />
      <rect width={1440} height={56} rx={24} fill={p.soft} />
      <rect y={32} width={1440} height={24} fill={p.soft} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={32 + i * 26} cy={28} r={7} fill={p.ink} opacity={0.25} />
      ))}
      {/* sidebar */}
      <rect x={0} y={56} width={240} height={844} fill={p.soft} opacity={0.45} />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={32} y={100 + i * 46} width={i === 1 ? 170 : 120 + (i % 3) * 20} height={16} rx={8} fill={i === 1 ? p.accent : p.ink} opacity={i === 1 ? 1 : 0.35} />
      ))}
      {/* KPI tiles */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${290 + i * 290} 100)`}>
          <rect width={260} height={130} rx={14} fill={p.field} opacity={0.6} />
          <rect x={24} y={28} width={90} height={12} rx={6} fill={p.ink} opacity={0.45} />
          <rect x={24} y={62} width={140} height={36} rx={8} fill={p.ink} />
        </g>
      ))}
      {/* chart */}
      <g transform="translate(290 270)">
        <rect width={840} height={320} rx={14} fill={p.field} opacity={0.35} />
        {bars.map((h, i) => (
          <rect key={i} x={36 + i * 44} y={290 - h} width={26} height={h} rx={5} fill={i === 11 ? p.accent : p.ink} opacity={i === 11 ? 1 : 0.75} />
        ))}
      </g>
      {/* table */}
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i} transform={`translate(290 ${630 + i * 50})`}>
          <rect width={1100} height={1} y={40} fill={p.ink} opacity={0.12} />
          <circle cx={10} cy={18} r={8} fill={i === 0 ? p.accent : p.ink} opacity={i === 0 ? 1 : 0.3} />
          <rect x={36} y={11} width={200 + (i % 2) * 60} height={14} rx={7} fill={p.ink} opacity={0.6} />
          <rect x={520} y={11} width={120} height={14} rx={7} fill={p.ink} opacity={0.3} />
          <rect x={900} y={11} width={80} height={14} rx={7} fill={p.ink} opacity={0.3} />
        </g>
      ))}
      {/* side panel */}
      <rect x={1160} y={270} width={240} height={320} rx={14} fill={p.ink} />
      <rect x={1188} y={300} width={120} height={14} rx={7} fill={p.field} opacity={0.6} />
      <circle cx={1280} cy={460} r={74} fill="none" stroke={p.accent} strokeWidth={18} strokeDasharray="330 470" transform="rotate(-90 1280 460)" />
    </g>
  );
}

function Identity({ p, label }: { p: Palette; label: string }) {
  const word = label.split(" ")[0].replace(/[^A-Za-z&.]/g, "");
  return (
    <g>
      <rect x={0} y={640} width={W} height={360} fill={p.soft} />
      <text
        x={120}
        y={600}
        fill={p.ink}
        style={{ fontFamily: "var(--font-serif)", fontSize: Math.min(380, 2500 / Math.max(word.length, 1)), letterSpacing: "-0.04em" }}
      >
        {word}
      </text>
      <g transform="translate(1300 820)">
        <circle r={110} fill={p.accent} />
        <circle r={78} fill="none" stroke={p.field} strokeWidth={3} />
        <text textAnchor="middle" y={22} fill={p.field} style={{ fontFamily: "var(--font-serif)", fontSize: 68 }}>
          {word.charAt(0)}
        </text>
      </g>
      <text x={124} y={830} fill={p.ink} opacity={0.7} style={{ fontFamily: "var(--font-mono)", fontSize: 26, letterSpacing: "0.06em" }}>
        EST. MMXXV — ARCHIVE № 01
      </text>
    </g>
  );
}

function Swatches({ p }: { p: Palette }) {
  const tiles = [p.ink, p.accent, p.soft, "#ffffff", p.ink, p.field];
  return (
    <g transform="translate(160 160)">
      {tiles.map((c, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <g key={i} transform={`translate(${col * 440} ${row * 360})`}>
            <rect width={400} height={320} rx={10} fill={c} stroke={p.ink} strokeOpacity={0.12} />
            <text x={28} y={286} fill={i === 0 || i === 4 || i === 1 ? p.field : p.ink} style={{ fontFamily: "var(--font-mono)", fontSize: 22 }}>
              {c.toUpperCase()}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Posters({ p, label }: { p: Palette; label: string }) {
  const word = label.split(" ")[0];
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${280 + i * 380} ${150 + (i % 2) * 60}) rotate(${(i - 1) * 3})`}>
          <rect width={340} height={480} fill={i === 1 ? p.accent : i === 0 ? p.soft : "#fff"} />
          <rect x={24} y={24} width={292} height={2} fill={p.ink} opacity={0.6} />
          <rect x={24} y={60} width={292} height={2} fill={p.ink} opacity={0.2} />
          <text x={24} y={240} fill={p.ink} style={{ fontFamily: "var(--font-serif)", fontSize: 96, letterSpacing: "-0.03em" }}>
            {word.slice(0, 5)}
          </text>
          {[0, 1, 2, 3].map((r) => (
            <rect key={r} x={24} y={330 + r * 26} width={180 + ((r * 37) % 100)} height={10} fill={p.ink} opacity={0.35} />
          ))}
          <circle cx={290} cy={430} r={20} fill={p.ink} opacity={0.85} />
        </g>
      ))}
    </g>
  );
}

function Pattern({ p, seed }: { p: Palette; seed: number }) {
  const rings = Array.from({ length: 22 }, (_, i) => i);
  return (
    <g>
      {rings.map((i) => (
        <ellipse
          key={i}
          cx={800 + Math.sin(i * 0.4 + seed) * 30}
          cy={540}
          rx={40 + i * 46}
          ry={28 + i * 32 + rand(i + seed) * 10}
          fill="none"
          stroke={i % 5 === 0 ? p.accent : p.ink}
          strokeWidth={i % 5 === 0 ? 5 : 2}
          opacity={i % 5 === 0 ? 1 : 0.45}
        />
      ))}
    </g>
  );
}

function TypeSpecimen({ p }: { p: Palette }) {
  return (
    <g>
      <text x={120} y={560} fill={p.ink} style={{ fontFamily: "var(--font-sans)", fontSize: 520, fontWeight: 600, letterSpacing: "-0.06em" }}>
        Aa
      </text>
      <text x={920} y={380} fill={p.accent} style={{ fontFamily: "var(--font-mono)", fontSize: 150, letterSpacing: "-0.02em" }}>
        0123
      </text>
      <text x={920} y={540} fill={p.ink} style={{ fontFamily: "var(--font-mono)", fontSize: 150, letterSpacing: "-0.02em" }}>
        4567
      </text>
      <rect x={120} y={720} width={1360} height={2} fill={p.ink} opacity={0.3} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={120} y={780 + i * 50} width={1360 - i * 280} height={18} rx={2} fill={p.ink} opacity={0.5 - i * 0.12} />
      ))}
    </g>
  );
}
