"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MealLogRecord } from "@/lib/types";

export function SymptomForm({ meals }: { meals: MealLogRecord[] }) {
  const [message, setMessage] = useState("");
  const [state, setState] = useState({
    mealLogId: meals[0]?.id ?? "",
    bloating: "0",
    abdominalPain: "0",
    nausea: "0",
    diarrhea: "0",
    constipation: "0",
    satiety: "5",
    energyLevel: "5",
    overallScore: "5",
    notes: ""
  });

  async function handleSubmit() {
    const response = await fetch("/api/symptoms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mealLogId: state.mealLogId,
        bloating: Number(state.bloating),
        abdominalPain: Number(state.abdominalPain),
        nausea: Number(state.nausea),
        diarrhea: Number(state.diarrhea),
        constipation: Number(state.constipation),
        satiety: Number(state.satiety),
        energyLevel: Number(state.energyLevel),
        overallScore: Number(state.overallScore),
        notes: state.notes
      })
    });
    const data = await response.json();
    setMessage(data.message || "已保存");
  }

  return (
    <Card className="border-slate-200/80 bg-white/84">
      <CardHeader>
        <CardTitle>新增症状反馈</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label>关联餐次 ID</Label>
          <Input value={state.mealLogId} onChange={(e) => setState({ ...state, mealLogId: e.target.value })} placeholder={meals[0]?.id} />
        </div>
        {[
          ["bloating", "腹胀"],
          ["abdominalPain", "腹痛"],
          ["nausea", "恶心"],
          ["diarrhea", "腹泻"],
          ["constipation", "便秘"],
          ["satiety", "饱腹感"],
          ["energyLevel", "精力状态"],
          ["overallScore", "整体评分"]
        ].map(([key, label]) => (
          <div key={key} className="space-y-2">
            <Label>{label} (0-10)</Label>
            <Input type="number" value={state[key as keyof typeof state]} onChange={(e) => setState({ ...state, [key]: e.target.value })} />
          </div>
        ))}
        <div className="space-y-2 md:col-span-2">
          <Label>备注</Label>
          <Textarea value={state.notes} onChange={(e) => setState({ ...state, notes: e.target.value })} />
        </div>
        <div className="md:col-span-2 flex items-center justify-between">
          <p className="text-sm text-slate-500">{message || "建议选择最近一次餐次进行关联，这样分析层才能更清晰地解释因果关系。"}</p>
          <Button onClick={handleSubmit} className="rounded-2xl">保存反馈</Button>
        </div>
      </CardContent>
    </Card>
  );
}
