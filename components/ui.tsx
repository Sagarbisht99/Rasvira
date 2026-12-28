import type { CSSProperties, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const strokeDefaults = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: "1em",
  height: "1em",
  "aria-hidden": true,
};

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

export function BagIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M5.4 8.5h13.2l1 11.2a.8.8 0 0 1-.8.8H5.2a.8.8 0 0 1-.8-.8l1-11.2Z" />
      <path d="M8.6 8.5V7.2a3.4 3.4 0 0 1 6.8 0v1.3" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M4 7.5h16" />
      <path d="M4 12h16" />
      <path d="M4 16.5h10" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M4 7h16" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M6.5 7l.8 12.1a1 1 0 0 0 1 .9h7.4a1 1 0 0 0 1-.9L17.5 7" />
      <path d="M10 11.5v5" />
      <path d="M14 11.5v5" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} strokeWidth={2.2} {...props}>
      <path d="m5 12.6 4.3 4.2L19 7" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
      aria-hidden="true"
      {...props}
    >
      <path d="m12 2.6 2.86 5.8 6.4.93-4.63 4.51 1.09 6.37L12 17.2l-5.72 3.01 1.09-6.37L2.74 9.33l6.4-.93L12 2.6Z" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2.4c.7 5.4 4.2 8.9 9.6 9.6-5.4.7-8.9 4.2-9.6 9.6-.7-5.4-4.2-8.9-9.6-9.6 5.4-.7 8.9-4.2 9.6-9.6Z" />
    </svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />
    </svg>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M4.5 19.5C4.5 11.3 9.6 4.9 20 4c.2 8.4-4.2 14.7-12.4 14.7" />
      <path d="M4.5 19.5c2.8-4.2 6.2-7.1 10.8-9.2" />
    </svg>
  );
}

export function StarAniseIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          d="M12 10.9C10.4 8.6 10.4 5.2 12 2.2c1.6 3 1.6 6.4 0 8.7Z"
          transform={`rotate(${angle} 12 12)`}
        />
      ))}
      <circle cx="12" cy="12" r="2.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PotIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M4.5 10.2h15v5.3a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-5.3Z" />
      <path d="M3 10.2h18" />
      <path d="M8.4 10.2a3.6 3.6 0 0 1 7.2 0" />
      <path d="M12 6.6V3" />
      <path d="M9.5 21.6h5" />
      <path d="M2 13.4h2.5M19.5 13.4H22" />
    </svg>
  );
}

export function FlameIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 21c4 0 6.5-2.6 6.5-6.2 0-2.8-1.8-4.6-3.5-6.1-.4 1.3-1.2 2.2-2.1 2.7.1-2.7-1-5.6-3.4-8.4.1 3.1-1.2 5.2-2.7 7.1C5.4 11.7 5 13.4 5 14.8 5 18.4 8 21 12 21Z" />
      <path d="M12 18.2c1.6 0 2.7-1.1 2.7-2.6 0-1.2-.7-2-1.7-2.8-.3.7-.8 1.1-1.2 1.4-.1-1-.5-1.9-1.3-2.7-.3 1.5-1.2 2.5-1.2 4.1 0 1.5 1.1 2.6 2.7 2.6Z" />
    </svg>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 3 5 6v5c0 4.4 2.9 8 7 10 4.1-2 7-5.6 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4.2" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M6.6 3.5h2.9l1.4 4-2 1.3a12.8 12.8 0 0 0 6.3 6.3l1.3-2 4 1.4v2.9a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7.5 8 5.7 8-5.7" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.9" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M14.5 8.2h2.2V4.8h-2.4c-2.5 0-4 1.5-4 4.1v1.8H8v3.3h2.3V21h3.4v-7h2.5l.5-3.3h-3V9.3c0-.7.3-1.1 1.8-1.1Z" />
    </svg>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10.2 9.2 4.8 2.8-4.8 2.8V9.2Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="m14.5 6-6 6 6 6" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="m9.5 6 6 6-6 6" />
    </svg>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M2.8 6.5h10.4v9.2H2.8z" />
      <path d="M13.2 9.4h3.6l3 3.1v3.2h-6.6" />
      <circle cx="7" cy="17.4" r="1.8" />
      <circle cx="16.6" cy="17.4" r="1.8" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <rect x="5" y="10.4" width="14" height="9.8" rx="2.4" />
      <path d="M8.2 10.4V8a3.8 3.8 0 0 1 7.6 0v2.4" />
      <path d="M12 14.4v2" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
      aria-hidden="true"
      {...props}
    >
      <path d="M8.2 5.6a1 1 0 0 1 1.5-.86l9.2 5.9a1 1 0 0 1 0 1.72l-9.2 5.9a1 1 0 0 1-1.5-.86V5.6Z" />
    </svg>
  );
}

export function WhatsappIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M20.2 11.6a8.2 8.2 0 0 1-12.1 7.2L3.8 20l1.3-4.1a8.2 8.2 0 1 1 15.1-4.3Z" />
      <path d="M9.2 8.6c.3-.1.6.1.8.5l.5 1.1c.1.3 0 .6-.2.8l-.5.5c.5 1 1.3 1.8 2.3 2.3l.5-.5c.2-.2.5-.3.8-.2l1.1.5c.4.2.6.5.5.8-.2.9-.9 1.4-1.8 1.4-2.9-.2-5.5-2.8-5.7-5.7 0-.9.5-1.6 1.4-1.8Z" />
    </svg>
  );
}

export function BookmarkIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

export function LightbulbIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M8.4 14.6a6 6 0 1 1 7.2 0c-.7.5-1.1 1.1-1.1 2.1V17H9.5v-.3c0-1-.4-1.6-1.1-2.1Z" />
    </svg>
  );
}

export function GiftIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M4 10.5h16V20H4z" />
      <path d="M3 7h18v3.5H3z" />
      <path d="M12 7v13" />
      <path d="M12 7C11 4.2 9.5 3 8 3a2.2 2.2 0 0 0 0 4h4Zm0 0c1-2.8 2.5-4 4-4a2.2 2.2 0 0 1 0 4h-4Z" />
    </svg>
  );
}

export function BookOpenIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 6.5C10.2 5 7.6 4.5 4 4.8v13.4c3.6-.3 6.2.2 8 1.6 1.8-1.4 4.4-1.9 8-1.6V4.8c-3.6-.3-6.2.2-8 1.7Z" />
      <path d="M12 6.5V19.8" />
    </svg>
  );
}

export function SproutIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 21v-9" />
      <path d="M12 12c0-4 2.5-6.5 7-7 0 4.4-2.5 6.8-7 7Z" />
      <path d="M12 15c0-3.2-2-5.2-5.8-5.6 0 3.5 2 5.5 5.8 5.6Z" />
      <path d="M7 21h10" />
    </svg>
  );
}

export function RepeatIcon(props: IconProps) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M4 12a8 8 0 0 1 13.6-5.7L20 8.6" />
      <path d="M20 4v5h-5" />
      <path d="M20 12a8 8 0 0 1-13.6 5.7L4 15.4" />
      <path d="M4 20v-5h5" />
    </svg>
  );
}

/** A hand-drawn style leafy sprig used around food imagery. */
export function LeafSprig({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  const leaves = [
    { x: 30, y: 91, angle: -125, scale: 0.86 },
    { x: 38, y: 83, angle: -25, scale: 0.92 },
    { x: 48, y: 73, angle: -120, scale: 0.98 },
    { x: 56, y: 65, angle: -18, scale: 0.95 },
    { x: 66, y: 55, angle: -118, scale: 0.9 },
    { x: 74, y: 47, angle: -22, scale: 0.82 },
    { x: 84, y: 37, angle: -112, scale: 0.72 },
    { x: 92, y: 29, angle: -35, scale: 0.68 },
  ];

  return (
    <svg
      viewBox="0 0 120 120"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M15 108C37 86 61 60 99 23"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {leaves.map((leaf, index) => (
        <path
          key={index}
          d="M0 0C5-13 20-20 35-17 30-4 16 4 0 0Z"
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.scale})`}
        />
      ))}
      <circle cx="99" cy="23" r="3.2" />
    </svg>
  );
}

/** Layered quarter-mandala filigree for anchoring corners of cream sections. */
export function MandalaCorner({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  const petalAngles = Array.from({ length: 7 }, (_, i) => i * 15);
  const alternateAngles = [7.5, 22.5, 37.5, 52.5, 67.5, 82.5];
  const dots = Array.from({ length: 21 }, (_, i) => i * 4.5);

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {[310, 268, 228, 190, 152, 114, 78, 44].map((r, i) => (
        <path
          key={r}
          d={`M ${r} 0 A ${r} ${r} 0 0 1 0 ${r}`}
          strokeDasharray={i === 0 ? "2 7" : i === 3 ? "1 5" : undefined}
          opacity={i % 2 === 0 ? 1 : 0.75}
        />
      ))}

      {petalAngles.map((angle) => (
        <path
          key={`outer-${angle}`}
          d="M 232 0 C 244 -10 264 -10 286 0 C 264 10 244 10 232 0 Z"
          transform={`rotate(${angle})`}
        />
      ))}

      {alternateAngles.map((angle) => (
        <path
          key={`inner-${angle}`}
          d="M 122 0 C 133 -10 150 -10 164 0 C 150 10 133 10 122 0 Z"
          transform={`rotate(${angle})`}
        />
      ))}

      {alternateAngles.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <circle
            key={`bud-${angle}`}
            cx={Number((Math.cos(rad) * 174).toFixed(2))}
            cy={Number((Math.sin(rad) * 174).toFixed(2))}
            r="3.2"
          />
        );
      })}

      {dots.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const radius = 298;
        return (
          <circle
            key={`dot-${angle}`}
            cx={Number((Math.cos(rad) * radius).toFixed(2))}
            cy={Number((Math.sin(rad) * radius).toFixed(2))}
            r={angle % 9 === 0 ? 2 : 1.2}
            fill="currentColor"
            stroke="none"
          />
        );
      })}

      {[0, 15, 30, 45, 60, 75, 90].map((angle) => (
        <path
          key={`ray-${angle}`}
          d="M 202 0 H 220"
          transform={`rotate(${angle})`}
        />
      ))}
    </svg>
  );
}

/** Rotating stamp with curved lettering — echoes traditional spice-market seals. */
export function RotatingSeal({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="seal-ring">
        <defs>
          <path
            id="rasvira-seal-path"
            d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text>
          <textPath
            href="#rasvira-seal-path"
            startOffset="0"
            textLength="266"
            lengthAdjust="spacing"
          >
            100% NATURAL • SLOW ROASTED • SINCE 1998 •
          </textPath>
        </text>
      </svg>
      <span className="seal-center">
        <StarAniseIcon />
      </span>
    </div>
  );
}
