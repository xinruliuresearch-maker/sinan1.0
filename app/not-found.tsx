import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-cyan-700">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950">页面不存在</h1>
        <p className="mt-4 text-slate-600">这个路由没有匹配到内容，可以回到首页或后台总览继续查看演示。</p>
      </div>
      <div className="flex gap-4">
        <Button asChild><Link href="/">返回首页</Link></Button>
        <Button variant="outline" asChild><Link href="/overview">进入后台</Link></Button>
      </div>
    </div>
  );
}
