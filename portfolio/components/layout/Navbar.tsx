"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";

import { NavBrandTypewriter } from "@/components/layout/NavBrandTypewriter";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { siteBrand } from "@/content/homepage";
import { primaryNav, type PrimaryNavItem } from "@/content/navigation";
import { navigateToHome } from "@/lib/navigate-home";
import { scrollToSectionId } from "@/lib/scroll-to-section";

const SCROLL_SECTION_IDS = ["samples", "experience", "skills", "contact"] as const;

/** No nav highlight while the hero is in view */
const HERO_SCROLL_CLEAR_PX = 180;
/** Section becomes active once its top crosses this line (below sticky header) */
const SECTION_ACTIVATE_OFFSET_PX = 132;

function syncHomeUrlHash(
  sectionId: string | null,
  homeHref: string,
): void {
  if (typeof window === "undefined") return;

  const pathname = window.location.pathname;
  if (pathname !== "/" && pathname !== homeHref) return;

  const next = sectionId ? `${pathname}#${sectionId}` : pathname;
  const current = `${pathname}${window.location.hash}`;
  if (current === next) return;

  window.history.replaceState(null, "", next);
}

function getSectionScrollTop(
  el: HTMLElement,
  scrollRoot: HTMLElement | null,
): number {
  if (!scrollRoot) {
    return el.getBoundingClientRect().top + window.scrollY;
  }
  const elRect = el.getBoundingClientRect();
  const rootRect = scrollRoot.getBoundingClientRect();
  return scrollRoot.scrollTop + (elRect.top - rootRect.top);
}

function getActiveScrollSection(
  scrollRoot: HTMLElement | null,
): (typeof SCROLL_SECTION_IDS)[number] | null {
  const scrollTop = scrollRoot?.scrollTop ?? window.scrollY;
  if (scrollTop < HERO_SCROLL_CLEAR_PX) return null;

  if (scrollRoot) {
    const nearBottom =
      scrollRoot.scrollTop + scrollRoot.clientHeight >=
      scrollRoot.scrollHeight - 48;
    if (nearBottom) return "contact";
  }

  const activateLine = scrollTop + SECTION_ACTIVATE_OFFSET_PX;
  let active: (typeof SCROLL_SECTION_IDS)[number] | null = null;

  for (const id of SCROLL_SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (activateLine >= getSectionScrollTop(el, scrollRoot)) {
      active = id;
    }
  }

  return active;
}

function isScrollNavItem(
  item: PrimaryNavItem,
): item is PrimaryNavItem & {
  sectionId: (typeof SCROLL_SECTION_IDS)[number];
} {
  return (
    item.sectionId !== undefined &&
    (SCROLL_SECTION_IDS as readonly string[]).includes(item.sectionId)
  );
}

function scrollSectionHref(sectionId: string, onHome: boolean) {
  return onHome ? `#${sectionId}` : `/#${sectionId}`;
}

const smoothScroll = (e: MouseEvent, id: string) => {
  if (window.location.pathname !== "/") return;
  e.preventDefault();
  scrollToSectionId(id);
  window.history.replaceState(null, "", `#${id}`);
};

type NavbarProps = {
  homeHref?: string;
  trailing?: ReactNode;
  showPrimaryNav?: boolean;
};

export function Navbar({
  homeHref = "/",
  trailing,
  showPrimaryNav = true,
}: NavbarProps) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [activeHashSection, setActiveHashSection] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastSyncedHashRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const nav = document.querySelector(".navbar") as HTMLElement | null;
    const scrollRoot =
      (document.querySelector(".page-wrapper") as HTMLElement | null) ?? null;

    const onScroll = () => {
      if (!nav) return;
      const scrollTop = scrollRoot ? scrollRoot.scrollTop : window.scrollY;
      if (scrollTop > 20) {
        nav.style.backdropFilter = "blur(20px)";
        nav.style.setProperty("-webkit-backdrop-filter", "blur(20px)");
        nav.style.boxShadow = "0 1px 0 rgba(124,58,237,0.15)";
      } else {
        nav.style.backdropFilter = "blur(0px)";
        nav.style.setProperty("-webkit-backdrop-filter", "blur(0px)");
        nav.style.boxShadow = "none";
      }
    };

    onScroll();
    const target: HTMLElement | Window = scrollRoot ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) {
      setActiveHashSection(null);
      return;
    }

    const scrollRoot =
      (document.querySelector(".page-wrapper") as HTMLElement | null) ?? null;

    const updateActiveSection = () => {
      const active = getActiveScrollSection(scrollRoot);
      setActiveHashSection(active);

      const hashKey = active ?? "";
      if (lastSyncedHashRef.current !== hashKey) {
        lastSyncedHashRef.current = hashKey;
        syncHomeUrlHash(active, homeHref);
      }
    };

    updateActiveSection();
    const target: HTMLElement | Window = scrollRoot ?? window;
    target.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      target.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      lastSyncedHashRef.current = undefined;
    };
  }, [onHome, homeHref]);

  const navLinkClassName = (active: boolean) =>
    `navbar__link whitespace-nowrap no-underline ${
      active ? "navbar__link--active" : ""
    }`;

  const renderNavItem = (item: PrimaryNavItem, onNavigate?: () => void) => {
    if (isScrollNavItem(item)) {
      const onSampleRoute =
        item.sectionId === "samples" &&
        (pathname === "/samples" || pathname.startsWith("/samples/"));
      const active =
        onSampleRoute || (onHome && activeHashSection === item.sectionId);
      return (
        <a
          href={scrollSectionHref(item.sectionId, onHome)}
          className={navLinkClassName(active)}
          onClick={(e) => {
            smoothScroll(e, item.sectionId);
            onNavigate?.();
          }}
        >
          {item.label}
        </a>
      );
    }

    const active =
      pathname === item.href || pathname.startsWith(`${item.href}/`);
    return (
      <Link
        href={item.href}
        className={navLinkClassName(active)}
        onClick={onNavigate}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <>
      <div
        className="navbar site-header-shell sticky top-0 z-[100] backdrop-blur-[20px]"
        style={{ backgroundColor: "var(--nav-bg)" }}
      >
        <header style={{ borderBottom: "1px solid var(--border-primary)" }}>
          <div className="flex items-center justify-between px-5 h-[48px] lg:px-[48px] lg:h-[52px]">
            <Link
              href={homeHref}
              className="flex min-w-0 shrink-0 items-center gap-2.5 outline-none lg:gap-3.5"
              onClick={(e) => navigateToHome(e, homeHref)}
            >
              <span className="flex min-w-0 max-w-[min(100%,240px)] flex-col justify-center gap-px overflow-hidden sm:max-w-[min(100%,320px)] lg:max-w-none">
                <NavBrandTypewriter
                  name={siteBrand.name}
                  subtitle={siteBrand.subtitle}
                />
              </span>
            </Link>

            <div className="hidden lg:flex items-center" style={{ gap: "8px" }}>
              {showPrimaryNav && (
                <nav className="flex items-center" style={{ gap: "0" }} aria-label="Primary">
                  {primaryNav.map((item, i) => (
                    <span key={item.label} className="flex items-center">
                      {i > 0 && (
                        <span
                          aria-hidden
                          style={{
                            color: "var(--border-color)",
                            fontSize: "12px",
                            userSelect: "none",
                            opacity: 0.4,
                            padding: "0 2px",
                          }}
                        >
                          |
                        </span>
                      )}
                      {renderNavItem(item)}
                    </span>
                  ))}
                </nav>
              )}

              <div
                aria-hidden
                style={{
                  width: "1px",
                  height: "18px",
                  background: "var(--border-color)",
                  margin: "0 12px",
                  opacity: 0.4,
                  flexShrink: 0,
                }}
              />
              <ThemeToggle />
              {trailing}
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle />
              <button
                type="button"
                className="hidden"
                style={{
                  width: "44px",
                  height: "44px",
                  color: "var(--text-secondary)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </header>
      </div>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-[190] bg-black/50 md:hidden lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <div
            className="fixed right-0 top-0 z-[200] flex h-full flex-col overflow-y-auto md:hidden lg:hidden"
            style={{
              width: "75vw",
              maxWidth: "300px",
              background: "var(--bg-secondary)",
              borderLeft: "1px solid var(--border-color)",
              padding: "24px 20px",
            }}
            role="dialog"
            aria-label="Navigation menu"
          >
            <nav className="flex flex-col" aria-label="Mobile primary">
              {primaryNav.map((item) => (
                <span
                  key={item.label}
                  className="block border-b border-[color:var(--border-color)]"
                >
                  {isScrollNavItem(item) ? (
                    <a
                      href={scrollSectionHref(item.sectionId, onHome)}
                      className={`navbar__link-mobile block no-underline ${
                        onHome && activeHashSection === item.sectionId
                          ? "navbar__link-mobile--active"
                          : ""
                      }`}
                      onClick={(e) => {
                        smoothScroll(e, item.sectionId);
                        setMobileOpen(false);
                      }}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={`navbar__link-mobile block no-underline ${
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`)
                          ? "navbar__link-mobile--active"
                          : ""
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </span>
              ))}
            </nav>
          </div>
        </>
      )}
    </>
  );
}

/** @deprecated Use Navbar — kept for gradual migration */
export const SiteHeader = Navbar;
