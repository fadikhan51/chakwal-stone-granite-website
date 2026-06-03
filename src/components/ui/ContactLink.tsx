import Link from "next/link";
import type { ComponentProps } from "react";
import { isExternalHref, resolveContactHref } from "@/lib/contact";

type ContactLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

export function ContactLink({ href, ...props }: ContactLinkProps) {
  const resolvedHref = resolveContactHref(href);
  const external = isExternalHref(resolvedHref);

  return (
    <Link
      href={resolvedHref}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}
