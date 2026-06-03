"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ContactLink, MaterialIcon, WhatsAppIcon } from "@/components/ui";
import type { CommonContent } from "@/lib/content";
import type { NavigationContent } from "@/lib/content";
import { cn } from "@/utils/cn";

type NavbarProps = {
  common: CommonContent;
  navigation: NavigationContent;
};

export function Navbar({ common, navigation }: NavbarProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 z-50 w-full border-b border-outline-variant/30 bg-surface/70 backdrop-blur-xl transition-all duration-300 dark:bg-surface-dim/70",
          isScrolled && "shadow-sm",
        )}
      >
        <div className="mx-auto flex max-w-container-max items-center justify-between px-margin-mobile py-4 md:px-margin-desktop">
          <Link
            href="/"
            className="font-display-lg text-headline-sm font-semibold text-on-surface dark:text-inverse-on-surface"
          >
            {common.site.name}
          </Link>

          <div className="hidden items-center md:flex">
            <div className="flex items-center space-x-gutter">
              {navigation.links.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  className={cn(
                    "font-body-md text-body-md transition-all duration-300",
                    isActive(link.href)
                      ? "border-b-2 border-tertiary pb-1 font-semibold text-tertiary"
                      : "text-on-surface-variant transition-colors duration-300 hover:text-primary hover:text-tertiary",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden items-center space-x-4 md:flex">
            <ContactLink
              href={common.chat.href}
              aria-label={common.chat.ariaLabel}
              className="p-2 transition-all hover:opacity-80"
            >
              <WhatsAppIcon />
            </ContactLink>
            <ContactLink
              href={common.quote.href}
              className="font-label-md rounded-lg bg-tertiary px-6 py-3 text-white shadow-[0_8px_24px_rgba(31,29,26,0.04)] transition-all duration-200 hover:bg-tertiary-fixed-dim active:scale-95"
            >
              {common.quote.label}
            </ContactLink>
          </div>

          <button
            type="button"
            className="p-2 text-on-surface md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            <MaterialIcon name={isMobileMenuOpen ? "close" : "menu"} />
          </button>
        </div>
      </nav>

      {isMobileMenuOpen ? (
        <div className="fixed inset-0 z-40 bg-on-surface/40 md:hidden" aria-hidden="true">
          <div className="absolute top-[73px] right-0 left-0 border-b border-outline-variant/30 bg-surface px-margin-mobile py-6 shadow-lg">
            <nav className="flex flex-col space-y-4">
              {navigation.links.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  className={cn(
                    "font-body-md text-body-md py-2 transition-colors",
                    isActive(link.href)
                      ? "font-semibold text-tertiary"
                      : "text-on-surface-variant hover:text-tertiary",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex items-center gap-4 border-t border-outline-variant/30 pt-6">
              <ContactLink
                href={common.chat.href}
                aria-label={common.chat.ariaLabel}
                className="p-2 transition-all hover:opacity-80"
              >
                <WhatsAppIcon />
              </ContactLink>
              <ContactLink
                href={common.quote.href}
                className="font-label-md flex-1 rounded-lg bg-tertiary px-6 py-3 text-center text-white transition-all hover:bg-tertiary-fixed-dim"
              >
                {common.quote.label}
              </ContactLink>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
