"use client";

import { usePathname } from "next/navigation";

export default function PadGate({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const padClass = isAdmin ? "" : "pt-12 md:pt-16";
  return <main className={padClass}>{children}</main>;
}
