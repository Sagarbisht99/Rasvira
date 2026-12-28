import Image from "next/image";

type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

const LOGO_WIDTH = 1344;
const LOGO_HEIGHT = 756;

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/rasvira-mark.png"
      alt=""
      width={104}
      height={116}
      className={className}
    />
  );
}

export function Logo({
  tone = "light",
  className = "",
  priority = false,
}: LogoProps) {
  return (
    <span
      className={`brand ${
        tone === "light" ? "brand-light" : "brand-dark"
      } ${className}`}
    >
      <Image
        src="/images/rasvira-user-logo.png"
        alt="Rasvira — The Taste of India"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority={priority}
        className="brand-logo-img"
      />
    </span>
  );
}
