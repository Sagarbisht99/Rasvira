"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
  CategoriesIcon,
  DashboardIcon,
  EnquiriesIcon,
  ExternalIcon,
  OrdersIcon,
  LogoutIcon,
  BlogsIcon,
  ProductsIcon,
  SettingsIcon,
  TestimonialsIcon,
} from "./icons";
import { ConfirmDialog } from "./confirm-dialog";
import { AdminToastHost } from "./admin-toast";

type NavItem = {
  href: string;
  label: string;
  icon: (props: { size?: number; className?: string }) => ReactNode;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: DashboardIcon },
  { href: "/admin/products", label: "Products", icon: ProductsIcon },
  { href: "/admin/categories", label: "Categories", icon: CategoriesIcon },
  { href: "/admin/blogs", label: "Blogs", icon: BlogsIcon },
  { href: "/admin/testimonials", label: "Testimonials", icon: TestimonialsIcon },
  { href: "/admin/orders", label: "Orders", icon: OrdersIcon },
  { href: "/admin/enquiries", label: "Enquiries", icon: EnquiriesIcon },
  { href: "/admin/settings", label: "Settings", icon: SettingsIcon },
];

const ROUTE_META: { match: (pathname: string) => boolean; title: string; subtitle: string }[] = [
  { match: (p) => p === "/admin", title: "Dashboard", subtitle: "Store overview and recent enquiries" },
  { match: (p) => p.startsWith("/admin/products/new"), title: "New product", subtitle: "Add a product to the catalogue" },
  { match: (p) => p.startsWith("/admin/products"), title: "Products", subtitle: "Manage wholesale products, pricing and images" },
  { match: (p) => p.startsWith("/admin/categories/new"), title: "New category", subtitle: "Add a shelf to the catalogue" },
  { match: (p) => p.startsWith("/admin/categories"), title: "Categories", subtitle: "Manage shelves and their products" },
  { match: (p) => p.startsWith("/admin/blogs/new"), title: "New story", subtitle: "Add a journal story" },
  { match: (p) => p.startsWith("/admin/blogs"), title: "Blogs", subtitle: "Manage journal stories and recipes" },
  { match: (p) => p.startsWith("/admin/testimonials"), title: "Testimonials", subtitle: "Manage buyer quotes and photos" },
  { match: (p) => p.startsWith("/admin/orders"), title: "Orders", subtitle: "Review and fulfil cash-on-delivery orders" },
  { match: (p) => p.startsWith("/admin/enquiries"), title: "Enquiries", subtitle: "Review incoming enquiries" },
  { match: (p) => p.startsWith("/admin/settings"), title: "Settings", subtitle: "Site identity and contact details" },
];

function routeMeta(pathname: string) {
  for (const item of ROUTE_META) {
    if (item.match(pathname)) return { title: item.title, subtitle: item.subtitle };
  }
  return { title: "Admin", subtitle: "Rasvira admin" };
}

export function AdminShell({
  username,
  expiresAt,
  children,
}: {
  username: string;
  expiresAt: number;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function expireSession() {
      if (cancelled) return;
      try {
        await fetch("/api/admin/auth/logout", { method: "POST" });
      } catch {
        // The server already rejects expired tokens; redirect regardless.
      }
      if (cancelled) return;
      router.replace("/admin/login");
      router.refresh();
    }

    const remaining = expiresAt - Date.now();
    if (remaining <= 0) {
      void expireSession();
      return () => {
        cancelled = true;
      };
    }

    const timer = window.setTimeout(expireSession, remaining);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [expiresAt, router]);

  const { title, subtitle } = routeMeta(pathname);
  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin" || pathname === "/admin/";
    return pathname.startsWith(href);
  };

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      // ignore network errors; redirect anyway
    }
    setLogoutOpen(false);
    setLoggingOut(false);
    router.push("/admin/login");
  }

  return (
    <div className="admin-root">
      <div className="admin-shell">
        {menuOpen ? <button className="admin-sidebar-overlay" aria-label="Close menu" onClick={() => setMenuOpen(false)} /> : null}
        <aside className={`admin-sidebar ${menuOpen ? "open" : ""}`}>
          <div className="admin-sidebar-top">
            <span className="admin-logo-tile">
              <Image src="/images/rasvira-mark.png" alt="Rasvira" width={32} height={32} priority />
            </span>
            <span className="admin-logo-name">RASVIRA</span>
          </div>
          <nav className="admin-nav" aria-label="Admin">
            <span className="admin-nav-label">Manage</span>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`admin-nav-item ${isActive(item.href) ? "active" : ""}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="admin-sidebar-foot">
            <Link href="/" className="admin-view-website">
              <ExternalIcon size={16} />
              View website
            </Link>
          </div>
        </aside>
        <div className="admin-main">
          <header className="admin-topbar">
            <div>
              <h1 className="admin-topbar-title">{title}</h1>
              <div className="admin-topbar-subtitle">{subtitle}</div>
            </div>
            <div className="admin-topbar-right">
              <button
                className="admin-btn admin-btn-ghost admin-menu-btn"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label="Toggle navigation"
              >
                ☰
              </button>
              <span className="admin-pill">Admin</span>
              <div className="admin-avatar-wrap" ref={dropdownRef}>
                <button
                  className="admin-avatar"
                  onClick={() => setDropdownOpen((open) => !open)}
                  aria-label="Admin menu"
                  aria-haspopup="menu"
                  aria-expanded={dropdownOpen}
                >
                  {username.charAt(0).toUpperCase()}
                </button>
                {dropdownOpen ? (
                  <div className="admin-dropdown" role="menu">
                    <div className="admin-dropdown-header">{username}</div>
                    <div className="admin-dropdown-sub">Administrator</div>
                    <button className="admin-dropdown-item" onClick={() => { setDropdownOpen(false); setLogoutOpen(true); }} role="menuitem">
                      <LogoutIcon size={14} /> Logout
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </header>
          <main className="admin-content">
            <div className="admin-content-inner">{children}</div>
          </main>
        </div>
      </div>

      <AdminToastHost />

      <ConfirmDialog
        open={logoutOpen}
        title="Logout"
        message="Are you sure you want to logout from the admin panel?"
        confirmLabel="Logout"
        confirmTone="danger"
        pending={loggingOut}
        onConfirm={handleLogout}
        onClose={() => setLogoutOpen(false)}
      />
    </div>
  );
}
