"use client";

import Link from "@/components/language/link";
import { useEffect } from "react";
import { usePathname } from "@/hooks/use-locale-navigation";
import { useTranslations } from "next-intl";
import {
  Heart,
  Home,
  LayoutDashboard,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { useWishlist } from "@/hooks/use-wishlist";
import { buildLoginUrl } from "@/lib/auth/return-path";
import { getRoleDashboardPath } from "@/lib/access/role-dashboard";
import type {
  DemoCredential,
  OAuthEnabled,
} from "@/components/auth/login-form";
import { Skeleton } from "@/components/ui/skeleton";
import { useHydrated } from "@/hooks/use-client-value";
import { type Locale } from "@/config/i18n.config";

interface StoreBottomNavProps {
  locale: Locale;
  oauthEnabled: OAuthEnabled;
  demoCredentials: DemoCredential[];
  emailVerificationRequired: boolean;
}

type NavTab = {
  key: string;
  icon: LucideIcon;
  label: string;
  badge?: number;
};

type NavItem =
  | (NavTab & { kind: "link"; href: string })
  | { kind: "placeholder"; key: string };

/**
 * Mobile Bottom Navigation Bar:
 * 4 balanced primary tabs:
 * 1. Home
 * 2. Categories (LayoutDashboard 4-panel icon)
 * 3. Wishlist (Heart icon with dynamic count badge)
 * 4. Help (MessageSquare speech-bubble icon)
 */
export function StoreBottomNav({
  locale,
}: StoreBottomNavProps) {
  const t = useTranslations();
  const pathname = usePathname();
  const { isAuthenticated, isLoading: sessionLoading, user } = useAuth();
  const mounted = useHydrated();
  const isLoading = sessionLoading || !mounted;
  const {
    items: wishlistItems,
    fetchWishlist,
    isSynced,
  } = useWishlist();

  const dashboardHref = getRoleDashboardPath(locale, user?.role);

  useEffect(() => {
    if (!isLoading && isAuthenticated && !isSynced && !dashboardHref) {
      fetchWishlist();
    }
  }, [isLoading, isAuthenticated, isSynced, fetchWishlist, dashboardHref]);

  const home = `/${locale}`;
  const categoriesPath = `/${locale}/categories`;
  const wishlistPath = `/${locale}/account/wishlist`;
  const wishlistHref = isAuthenticated
    ? wishlistPath
    : buildLoginUrl(locale, wishlistPath);
  const helpPath = `/${locale}/contact`;

  const navLabel = t.has("common.navigation")
    ? t("common.navigation")
    : "Main navigation";

  const items: NavItem[] = [
    {
      kind: "link",
      key: "home",
      href: home,
      icon: Home,
      label: t("common.home") || "Home",
    },
    {
      kind: "link",
      key: "categories",
      href: categoriesPath,
      icon: LayoutDashboard,
      label: "Categories",
    },
    ...(isLoading
      ? [{ kind: "placeholder", key: "wishlist" } as const]
      : dashboardHref
        ? []
        : [
            {
              kind: "link",
              key: "wishlist",
              href: wishlistHref,
              icon: Heart,
              label: t("common.wishlist") || "Wishlist",
              badge: wishlistItems.length,
            } as const,
          ]),
    {
      kind: "link",
      key: "help",
      href: helpPath,
      icon: MessageSquare,
      label: "Help",
    },
  ];

  const within = (path: string) =>
    pathname === path || pathname.startsWith(`${path}/`);

  const isActive = (key: string, href: string) => {
    if (key === "home") return pathname === home || pathname === `${home}/`;
    if (key === "categories") return within(categoriesPath);
    if (key === "wishlist") return within(wishlistPath);
    if (key === "help") return within(helpPath) || within(`/${locale}/faq`);
    const [path] = href.split("?");
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const iconBox = "grid h-6 w-6 place-items-center";
  const tabClass =
    "flex w-full flex-col items-center gap-1 px-1 pb-1.5 pt-2 text-[10.5px] font-medium leading-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset";

  const isProductDetailPage =
    pathname.includes("/products/") &&
    !pathname.endsWith("/products") &&
    !pathname.endsWith("/products/");

  if (isProductDetailPage) {
    return (
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-[#E8E2D9] bg-white/98 backdrop-blur-md",
          "pb-[env(safe-area-inset-bottom)] xl:hidden shadow-[0_-4px_12px_rgba(0,0,0,0.06)]",
        )}
      >
        <div className="flex items-center gap-3 px-4 py-2.5">
          <button
            type="button"
            data-testid="mobile-sticky-add-to-cart"
            onClick={() => {
              const addBtn = (document.querySelector(
                '[data-action="add-to-cart"]',
              ) ||
                document.getElementById("add-to-cart-button") ||
                document.querySelector('button[data-action="add-to-cart"]')) as HTMLButtonElement | null;
              if (addBtn) {
                addBtn.click();
              } else {
                window.dispatchEvent(new CustomEvent("trigger-add-to-cart"));
              }
            }}
            className="flex-1 h-12 rounded-md bg-[#A01633] text-white flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider hover:bg-[#800020] transition-colors shadow-sm cursor-pointer"
          >
            <svg
              className="w-4 h-4 fill-none stroke-current stroke-2"
              viewBox="0 0 24 24"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>ADD TO CART</span>
          </button>

          <Link
            href={wishlistHref}
            className="w-12 h-12 rounded-md border border-[#E8E2D9] bg-white flex items-center justify-center text-[#A01633] hover:bg-[#FAF7F2] transition-colors shrink-0 shadow-xs"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5 text-[#A01633]" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <nav
      aria-label={navLabel}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-[#E8E2D9] bg-white/95 backdrop-blur-md",
        "pb-[env(safe-area-inset-bottom)] xl:hidden shadow-[0_-2px_10px_rgba(0,0,0,0.03)]",
      )}
    >
      <ul className="flex items-stretch">
        {items.map((item) => {
          if (item.kind === "placeholder") {
            return (
              <li key={item.key} className="flex-1">
                <span
                  aria-hidden="true"
                  className="flex flex-col items-center gap-1 px-1 pb-1.5 pt-2"
                >
                  <span className={iconBox}>
                    <Skeleton className="h-5 w-5 rounded-md" />
                  </span>
                  <Skeleton className="h-2.5 w-10" />
                </span>
              </li>
            );
          }

          const Icon = item.icon;
          const active = isActive(item.key, item.href);
          const badge = item.badge ?? 0;
          const tabClassName = cn(
            tabClass,
            active
              ? "text-[#7A1325] font-semibold"
              : "text-[#5A6578] hover:text-[#1A1A1A]",
          );

          const face = (
            <>
              <span className={cn("relative", iconBox)}>
                <Icon
                  className={cn(
                    "h-5 w-5 transition-all duration-200",
                    active
                      ? "stroke-[2.2] scale-105 text-[#7A1325]"
                      : "stroke-[1.8] text-[#5A6578]",
                  )}
                  aria-hidden="true"
                />
                {badge > 0 && (
                  <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#7A1325] px-1 text-[9px] font-bold leading-none text-white shadow-xs">
                    {badge > 99 ? "99+" : badge}
                  </span>
                )}
              </span>
              <span className="max-w-full truncate">{item.label}</span>
            </>
          );

          return (
            <li key={item.key} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={tabClassName}
              >
                {face}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
