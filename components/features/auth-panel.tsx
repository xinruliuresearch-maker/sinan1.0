"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AuthPanel() {
  const [message, setMessage] = useState("演示账号：crohn@example.com / demo1234");
  const [register, setRegister] = useState({ name: "", email: "", password: "" });
  const [login, setLogin] = useState({ email: "crohn@example.com", password: "demo1234" });

  async function submit(url: string, payload: Record<string, string>) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    setMessage(data.message || "已完成");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="border-slate-200/80 bg-white/84">
        <CardHeader><CardTitle>登录</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>邮箱</Label><Input value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} /></div>
          <div className="space-y-2"><Label>密码</Label><Input type="password" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} /></div>
          <Button onClick={() => submit("/api/auth/login", login)} className="rounded-2xl">登录</Button>
        </CardContent>
      </Card>
      <Card className="border-slate-200/80 bg-white/84">
        <CardHeader><CardTitle>创建账户</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>姓名</Label><Input value={register.name} onChange={(e) => setRegister({ ...register, name: e.target.value })} /></div>
          <div className="space-y-2"><Label>邮箱</Label><Input value={register.email} onChange={(e) => setRegister({ ...register, email: e.target.value })} /></div>
          <div className="space-y-2"><Label>密码</Label><Input type="password" value={register.password} onChange={(e) => setRegister({ ...register, password: e.target.value })} /></div>
          <Button onClick={() => submit("/api/auth/register", register)} className="rounded-2xl">注册</Button>
        </CardContent>
      </Card>
      <p className="lg:col-span-2 text-sm text-slate-500">{message}</p>
    </div>
  );
}
