"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UserProfileRecord } from "@/lib/types";

const split = (value: string) => value.split(/[,\n]/).map((item) => item.trim()).filter(Boolean);

export function ProfileForm({ profile, userName }: { profile: UserProfileRecord | null; userName: string }) {
  const [form, setForm] = useState({
    age: profile?.age?.toString() ?? "",
    sex: profile?.sex ?? "",
    height: profile?.height?.toString() ?? "",
    weight: profile?.weight?.toString() ?? "",
    conditions: profile?.conditions.join(", ") ?? "",
    preferences: profile?.preferences.join(", ") ?? "",
    allergies: profile?.allergies.join(", ") ?? "",
    avoidFoods: profile?.avoidFoods.join(", ") ?? "",
    goal: profile?.goal ?? ""
  });
  const [message, setMessage] = useState("");

  async function handleSubmit() {
    const response = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        age: form.age ? Number(form.age) : null,
        sex: form.sex,
        height: form.height ? Number(form.height) : null,
        weight: form.weight ? Number(form.weight) : null,
        conditions: split(form.conditions),
        preferences: split(form.preferences),
        allergies: split(form.allergies),
        avoidFoods: split(form.avoidFoods),
        goal: form.goal
      })
    });
    const data = await response.json();
    setMessage(data.message || "已保存");
  }

  return (
    <Card className="border-slate-200/80 bg-white/84">
      <CardHeader>
        <CardTitle>画像信息编辑</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2"><Label>姓名</Label><Input value={userName} disabled /></div>
        <div className="space-y-2"><Label>年龄</Label><Input value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} /></div>
        <div className="space-y-2"><Label>性别</Label><Input value={form.sex} onChange={(e) => setForm({ ...form, sex: e.target.value })} /></div>
        <div className="space-y-2"><Label>身高（cm）</Label><Input value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} /></div>
        <div className="space-y-2"><Label>体重（kg）</Label><Input value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} /></div>
        <div className="space-y-2 md:col-span-2"><Label>疾病 / 健康状况</Label><Textarea value={form.conditions} onChange={(e) => setForm({ ...form, conditions: e.target.value })} /></div>
        <div className="space-y-2"><Label>饮食偏好</Label><Textarea value={form.preferences} onChange={(e) => setForm({ ...form, preferences: e.target.value })} /></div>
        <div className="space-y-2"><Label>过敏原</Label><Textarea value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} /></div>
        <div className="space-y-2"><Label>忌口食物</Label><Textarea value={form.avoidFoods} onChange={(e) => setForm({ ...form, avoidFoods: e.target.value })} /></div>
        <div className="space-y-2"><Label>目标</Label><Input value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} /></div>
        <div className="md:col-span-2 flex items-center justify-between">
          <p className="text-sm text-slate-500">{message || "疾病、偏好、过敏原与忌口可以用逗号分隔，方便结构化保存。"}</p>
          <Button onClick={handleSubmit} className="rounded-2xl">保存画像</Button>
        </div>
      </CardContent>
    </Card>
  );
}
