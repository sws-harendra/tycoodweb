"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export interface HideOnRoutesProps {
  routes: string[];
  children: ReactNode;
}

/**
 * Conditionally hides server-rendered layout fragments on specified routes.
 */
export function HideOnRoutes({ routes, children }: HideOnRoutesProps) {
  const pathname = usePathname();

  if (pathname && routes.some((route) => pathname === route || pathname.startsWith(`${route}/`))) {
    return null;
  }

  return <>{children}</>;
}
