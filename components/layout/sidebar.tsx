import type { Route } from "next";
import Link from "next/link";
import {
  BarChart3,
  ClipboardList,
  FileText,
  HeartPulse,
  LayoutDashboard,
  MessageSquareMore,
  Settings,
  Sparkles,
  UserRound
} from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

const navItems: { href: Route; label: string; icon: typeof LayoutDashboard; hint: string }[] = [
  { href: "/overview", label: "总览", icon: LayoutDashboard, hint: "系统指挥台" },
  { href: "/profile", label: "用户画像", icon: UserRound, hint: "基础背景与目标" },
  { href: "/health-data", label: "健康数据", icon: HeartPulse, hint: "指标与报告" },
  { href: "/meal-log", label: "饮食记录", icon: ClipboardList, hint: "餐次录入" },
  { href: "/symptom-feedback", label: "症状反馈", icon: FileText, hint: "耐受追踪" },
  { href: "/analysis", label: "分析报告", icon: Sparkles, hint: "可解释结论" },
  { href: "/copilot", label: "智能问答", icon: MessageSquareMore, hint: "上下文问答" },
  { href: "/dashboard", label: "趋势看板", icon: BarChart3, hint: "信号与变化" },
  { href: "/settings", label: "系统设置", icon: Settings, hint: "运行模式与扩展" }
];

export function Sidebar({ pathname }: { pathname: string }) {
  return (
    <aside className="hidden w-80 shrink-0 border-r border-slate-200/60 bg-[linear-gradient(180deg,#08111f_0%,#0b1628_44%,#10223b_100%)] px-6 py-8 text-slate-100 lg:block">
      <div className="mb-10 rounded-[30px] border border-cyan-400/10 bg-white/5 p-6 shadow-[0_22px_70px_rgba(6,14,25,0.36)]">
        <p className="text-xs uppercase tracking-[0.32em] text-cyan-300/80">Food Compass / SiNan Diet OS</p>
        <h1 className="mt-3 text-2xl font-semibold">{APP_NAME}</h1>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          面向胃肠疾病、控糖与慢病管理场景的饮食决策工作台，强调可解释、可追溯与可持续反馈。
        </p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center justify-between rounded-2xl border px-4 py-3 transition-all",
                active
                  ? "border-cyan-400/40 bg-cyan-400/10 text-white shadow-[0_10px_30px_rgba(13,148,136,0.16)]"
                  : "border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn("rounded-xl p-2", active ? "bg-cyan-400/10 text-cyan-100" : "bg-white/5 text-slate-300 group-hover:text-white")}>
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="text-xs text-slate-400">{item.hint}</div>
                </div>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-[24px] border border-white/10 bg-white/5 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-400">演示友好</p>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          已接入本地模型调用链路，适合课程答辩、科研展示、比赛演示与后续产品迭代。
        </p>
      </div>
    </aside>
  );
}
