import Link from "next/link";
import { AuthPanel } from "@/components/features/auth-panel";
import { Button } from "@/components/ui/button";

export default function AuthPage() {
  return (
    <div className="mx-auto min-h-screen max-w-5xl px-6 py-20">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.28em] text-cyan-700">账户访问</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950">登录或创建演示账户</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          当前 MVP 使用轻量邮箱密码登录，方便本地演示、课堂答辩和快速验证整体产品流程。
        </p>
      </div>
      <AuthPanel />
      <div className="mt-10">
        <Button variant="outline" asChild className="rounded-2xl">
          <Link href="/overview">直接进入工作台</Link>
        </Button>
      </div>
    </div>
  );
}
