import Link from "next/link";
import { MaterialIcon } from "@/components/ui";
import type { CommonContent } from "@/lib/content";
import type { NavigationContent } from "@/lib/content";

type FooterProps = {
  common: CommonContent;
  navigation: NavigationContent;
};

export function Footer({ common, navigation }: FooterProps) {
  const { footer } = navigation;

  return (
    <footer
      className="w-full border-t border-outline-variant bg-surface-container-highest pt-section-padding pb-12 dark:bg-inverse-surface"
      id="contact"
    >
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter px-margin-mobile md:grid-cols-4 md:px-margin-desktop">
        <div className="col-span-1 md:col-span-2">
          <div className="font-display-lg text-headline-md text-on-surface mb-6">
            {common.site.name}
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mb-8 max-w-md">
            {common.site.tagline}
          </p>
        </div>

        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">
            {footer.quickLinksTitle}
          </h4>
          <ul className="space-y-3 font-body-md text-body-md">
            {footer.quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-on-surface-variant transition-transform duration-300 hover:translate-x-1 hover:text-tertiary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">
            {footer.legalTitle}
          </h4>
          <ul className="space-y-3 font-body-md text-body-md">
            {footer.legalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-on-surface-variant transition-transform duration-300 hover:translate-x-1 hover:text-tertiary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-container-max flex-col items-center justify-between border-t border-outline-variant/50 px-margin-mobile pt-8 md:flex-row md:px-margin-desktop">
        <p className="font-body-md text-body-md text-on-surface-variant opacity-80 hover:opacity-100">
          {common.site.copyright}
        </p>
        <div className="mt-4 flex space-x-4 md:mt-0">
          <Link
            href="#"
            className="text-on-surface-variant transition-colors hover:text-tertiary"
            aria-label="Social link"
          >
            <MaterialIcon name="link" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
