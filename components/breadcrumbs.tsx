import Link from "next/link";
import { ChevronRightIcon } from "./ui";

export type Crumb = {
  label: string;
  href?: string;
};

export function Breadcrumbs({
  items,
  className = "",
  tone = "light",
}: {
  items: Crumb[];
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <nav
      className={`crumbs crumbs-${tone} ${className}`}
      aria-label="Breadcrumb"
    >
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`}>
              {item.href && !isLast ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast ? (
                <ChevronRightIcon className="crumb-sep" aria-hidden="true" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
