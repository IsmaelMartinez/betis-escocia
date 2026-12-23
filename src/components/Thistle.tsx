/** A simple Scottish thistle, the emblem of the Tartán bético design. */
export default function Thistle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* flower tuft */}
      <path d="M9 12 L11 4 L13 11 L16 3 L19 11 L21 4 L23 12 Z" fill="#8e4fc0" />
      {/* head */}
      <ellipse cx="16" cy="15.5" rx="6.5" ry="5" fill="#00954c" />
      <path
        d="M11 14 L21 17 M11 17 L21 14"
        stroke="#006b37"
        strokeWidth="1"
        fill="none"
      />
      {/* stem and leaves */}
      <path d="M16 20 L16 30" stroke="#006b37" strokeWidth="1.6" />
      <path d="M16 25 C12 23 9 24 7 27 C10 27 13 27 16 26 Z" fill="#00954c" />
      <path d="M16 23 C20 21 23 22 25 25 C22 25 19 25 16 24 Z" fill="#00954c" />
    </svg>
  );
}
