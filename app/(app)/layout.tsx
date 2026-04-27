import type { ReactNode } from "react";
import { headers } from "next/headers";
import { AppShell } from "@/components/layout/app-shell";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  headers();
  return <AppShell>{children}</AppShell>;
}
