import styles from "./HeroFlowMark.module.css";

const nodes = [
  { id: "encontrar", label: "ENCONTRAR", x: 72, y: 48 },
  { id: "converter", label: "CONVERTER", x: 268, y: 118 },
  { id: "automatizar", label: "AUTOMATIZAR", x: 72, y: 198 },
  { id: "medir", label: "MEDIR", x: 268, y: 268 },
] as const;

export default function HeroFlowMark() {
  return (
    <div className="pointer-events-none select-none" aria-hidden="true">
      <svg
        className={styles.mark}
        viewBox="0 0 400 340"
        role="presentation"
        focusable="false"
      >
        <defs>
          <linearGradient id="vernity-hero-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7f1d1d" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#b91c1c" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="170" r="132" fill="none" stroke="rgba(255,255,255,0.04)" />
        <circle cx="200" cy="170" r="88" fill="none" stroke="rgba(185,28,28,0.08)" />

        <path
          className={styles.connector}
          d="M108 62 C 170 70, 210 96, 232 118"
          fill="none"
          stroke="url(#vernity-hero-line)"
          strokeWidth="1.25"
        />
        <path
          className={styles.connector}
          d="M232 142 C 190 160, 150 176, 108 198"
          fill="none"
          stroke="url(#vernity-hero-line)"
          strokeWidth="1.25"
        />
        <path
          className={styles.connector}
          d="M108 222 C 170 236, 214 248, 232 268"
          fill="none"
          stroke="url(#vernity-hero-line)"
          strokeWidth="1.25"
        />

        {nodes.map((node) => (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
            <rect
              className={styles.node}
              x="0"
              y="0"
              width="136"
              height="44"
              rx="4"
            />
            <circle cx="16" cy="22" r="3.5" fill="#b91c1c" opacity="0.85" />
            <text className={styles.label} x="28" y="26">
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
