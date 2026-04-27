import type { ReactNode } from "react";
import { APP_TAGLINE } from "@/lib/constants";

export function Topbar({
  title,
  subtitle,
  actions
}: {
  title: string;
  subtitle: string;
  actions?: ReactNode;
}) {
  return (
    <header className="border-b border-slate-200/70 bg-white/70 px-6 py-7 backdrop-blur">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-cyan-700">{APP_TAGLINE}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 xl:text-[34px]">{title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {actions}
          <div className="rounded-2xl border border-cyan-100 bg-[linear-gradient(180deg,#f6fbfc_0%,#eef8f8_100%)] px-4 py-3 text-sm text-cyan-900 shadow-sm">
            支持本地模型接入，异常时自动回退到演示模式。
          </div>
        </div>
      </div>
    </header>
  );
}
