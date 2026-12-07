"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { clsx } from "clsx";
import {
  LayoutDashboard,
  Package,
  Users,
  Building2,
  BarChart3,
  Settings,
  LogOut,
  X,
  MapPin,
  KeyRound,
  Wrench,
  ClipboardCheck,
  Bell,
  FileText,
  Store,
} from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { NexoraIcon } from "@/components/ui/nexora-logo";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/assets", label: "Assets", icon: Package },
  { href: "/locations", label: "Locations", icon: MapPin },
  { href: "/vendors", label: "Vendors", icon: Store },
  { href: "/purchase-orders", label: "Purchase Orders", icon: FileText },
  { href: "/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/audits", label: "Audits", icon: ClipboardCheck },
  { href: "/licenses", label: "Licenses", icon: KeyRound },
  { href: "/users", label: "Users", icon: Users },
  { href: "/departments", label: "Organisation", icon: Building2 },
  { href: "/reports", label: "Reports", icon: BarChart3 },
];

export function isActiveRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const asideRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close on route change (mobile)
  const prevPathname = useRef(pathname);
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      onClose?.();
    }
  }, [pathname, onClose]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Focus trap when drawer is open on mobile
  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const aside = asideRef.current;
    if (!aside) return;
    const focusableSelectors = [
      "a[href]",
      "button:not([disabled])",
      "input:not([disabled])",
      "[tabindex]:not([tabindex='-1'])",
    ].join(", ");
    const focusableElements = Array.from(
      aside.querySelectorAll<HTMLElement>(focusableSelectors),
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    const trapFocus = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (focusableElements.length === 0) { e.preventDefault(); return; }
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) { e.preventDefault(); lastFocusable.focus(); }
      } else {
        if (document.activeElement === lastFocusable) { e.preventDefault(); firstFocusable.focus(); }
      }
    };
    document.addEventListener("keydown", trapFocus);
    return () => document.removeEventListener("keydown", trapFocus);
  }, [open]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        ref={asideRef}
        id="sidebar"
        role="navigation"
        aria-label="Main navigation"
        aria-hidden={!open ? "true" : undefined}
        className={clsx(
          "fixed left-0 top-0 h-full w-60 flex flex-col z-30 transition-transform duration-200",
          "bg-[hsl(228,39%,7%)] border-r border-white/[0.06]",
          "pb-[env(safe-area-inset-bottom)]",
          "lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Logo + Close button */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <NexoraIcon size={30} />
            <span className="font-bold tracking-tight text-white text-sm">NEXORA</span>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close navigation menu"
            className="lg:hidden flex items-center justify-center w-11 h-11 -mr-2 text-white/40 hover:text-white/80 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto" aria-label="Site pages">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = isActiveRoute(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "flex items-center gap-3 px-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-[hsl(243,75%,59%)]/20 text-white"
                    : "text-white/50 hover:text-white hover:bg-white/[0.06]",
                )}
              >
                <Icon
                  size={17}
                  aria-hidden="true"
                  className={active ? "text-[hsl(243,75%,70%)]" : ""}
                />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom: Notifications + Settings + Logout */}
        <div className="px-3 py-4 border-t border-white/[0.06] space-y-0.5">
          <Link
            href="/notifications"
            aria-current={pathname === "/notifications" ? "page" : undefined}
            className={clsx(
              "flex items-center gap-3 px-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors",
              pathname === "/notifications"
                ? "bg-[hsl(243,75%,59%)]/20 text-white"
                : "text-white/50 hover:text-white hover:bg-white/[0.06]",
            )}
          >
            <Bell size={17} aria-hidden="true" />
            Notifications
          </Link>
          <Link
            href="/settings"
            aria-current={pathname.startsWith("/settings") ? "page" : undefined}
            className={clsx(
              "flex items-center gap-3 px-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors",
              pathname.startsWith("/settings")
                ? "bg-[hsl(243,75%,59%)]/20 text-white"
                : "text-white/50 hover:text-white hover:bg-white/[0.06]",
            )}
          >
            <Settings size={17} aria-hidden="true" />
            Settings
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 min-h-[44px] rounded-lg text-sm font-medium text-white/50 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <LogOut size={17} aria-hidden="true" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
