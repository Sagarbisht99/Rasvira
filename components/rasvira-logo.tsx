type LogoProps = {
  tone?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
  markClassName?: string;
};

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 130"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2 11C18 2 40 2 60 6 88 11 107 27 110 50c3 22-12 39-34 45l36 32H88c-20 0-33-8-42-24-6-11-12-15-22-15v31c0 5-2 8-7 8H8V22c0-5-2-9-6-11ZM24 29v41c20 0 38 2 51-8 11-9 10-27-6-31-13-4-29-4-45-2Z"
      />
    </svg>
  );
}

export function Logo({
  tone = "light",
  showTagline = true,
  className = "",
  markClassName = "",
}: LogoProps) {
  return (
    <span className={`brand ${tone === "light" ? "brand-light" : "brand-dark"} ${className}`}>
      <LogoMark className={`brand-mark ${markClassName}`} />
      <span className="brand-copy">
        <span className="brand-word">RASVIRA</span>
        {showTagline ? (
          <span className="brand-tagline">Essence of Indian Flavour</span>
        ) : null}
      </span>
    </span>
  );
}
