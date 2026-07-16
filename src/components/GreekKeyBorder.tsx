type Props = {
  className?: string;
  patternId?: string;
};

/** Repeating Greek key / meander border — gold (#C9A96E). */
export function GreekKeyBorder({
  className = "",
  patternId = "greek-key",
}: Props) {
  return (
    <div
      className={`w-full overflow-hidden text-[#C9A96E] ${className}`}
      aria-hidden
    >
      <svg
        className="block h-6 w-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id={patternId}
            width="48"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M2 18 H14 V6 H26 V18 H38 V6 H46"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="miter"
              strokeLinecap="square"
            />
            <path
              d="M2 18 V20 H46 V18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.45"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
