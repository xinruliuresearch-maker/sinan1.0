"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MealLogRecord } from "@/lib/types";

export function AnalysisGenerator({ meals }: { meals: MealLogRecord[] }) {
  const [mealLogId, setMealLogId] = useState(meals[0]?.id ?? "");
  const [message, setMessage] = useState("");

  async function generate() {
    const response = await fetch("/api/analysis/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mealLogId })
    });
    const data = await response.json();
    setMessage(data.message || "已生成");
  }

  return (
    <Card className="border-slate-200/80 bg-white/84">
      <CardHeader>
        <CardTitle>生成新的分析报告</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>餐次 ID</Label>
          <Input value={mealLogId} onChange={(e) => setMealLogId(e.target.value)} placeholder={meals[0]?.id} />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">{message || "系统会先运行规则引擎，再调用 AI 生成更偏解释型的总结结果。"}</p>
          <Button onClick={generate} className="rounded-2xl">生成报告</Button>
        </div>
      </CardContent>
    </Card>
  );
}
