type Props = {
  className?: string;
  mirror?: boolean;
};

/** Minimal Doric column silhouette — architectural frame. */
export function DoricColumn({ className = "", mirror = false }: Props) {
  return (
    <svg
      viewBox="0 0 80 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      style={mirror ? { transform: "scaleX(-1)" } : undefined}
    >
      <rect x="8" y="8" width="64" height="10" fill="currentColor" />
      <path d="M14 18 H66 L58 36 H22 Z" fill="currentColor" opacity="0.9" />
      <rect x="24" y="36" width="32" height="6" fill="currentColor" opacity="0.75" />
      <rect x="26" y="42" width="28" height="230" fill="currentColor" opacity="0.55" />
      <line x1="32" y1="48" x2="32" y2="266" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <line x1="40" y1="48" x2="40" y2="266" stroke="currentColor" strokeWidth="1.25" opacity="0.5" />
      <line x1="48" y1="48" x2="48" y2="266" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <rect x="22" y="272" width="36" height="8" fill="currentColor" opacity="0.8" />
      <rect x="14" y="280" width="52" height="10" fill="currentColor" />
      <rect x="8" y="290" width="64" height="12" fill="currentColor" opacity="0.9" />
    </svg>
  );
}
