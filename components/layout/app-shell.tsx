import { ReactNode } from "react";
import { headers } from "next/headers";
import { Sidebar } from "@/components/layout/sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = headers().get("x-pathname") || "/overview";
  return (
    <div className="min-h-screen bg-background lg:flex">
      <Sidebar pathname={pathname} />
      <main className="min-h-screen flex-1">{children}</main>
    </div>
  );
}
