import Link from "next/link";
import type { ComponentProps } from "react";
import { locales } from "@/i18n/config";
import { builtRoutes } from "@/lib/site";

/** Strips the locale prefix and hash: "/id/products#x" → "/products". */
function routeOf(href: string) {
  const path = href.split(/[?#]/)[0];
  const stripped = path.replace(new RegExp(`^/(${locales.join("|")})(?=/|$)`), "");
  return stripped === "" ? "/" : stripped;
}

/** next/link that only prefetches pages that are already built (see builtRoutes). */
export function AppLink({ href, prefetch, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const built = builtRoutes.includes(routeOf(href));
  return <Link href={href} prefetch={built ? prefetch : false} {...props} />;
}
