"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function HealthMetricForm() {
  const [message, setMessage] = useState("");
  const [state, setState] = useState({
    metricType: "空腹血糖",
    metricValue: "",
    unit: "mmol/L",
    recordedAt: "",
    notes: ""
  });

  async function onSubmit() {
    const response = await fetch("/api/health-metrics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        metricType: state.metricType,
        metricValue: Number(state.metricValue),
        unit: state.unit,
        recordedAt: state.recordedAt || new Date().toISOString(),
        note: state.notes
      })
    });
    const data = await response.json();
    setMessage(data.message || "已保存");
  }

  return (
    <Card className="border-slate-200/80 bg-white/84">
      <CardHeader>
        <CardTitle>新增健康指标</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2"><Label>指标类型</Label><Input value={state.metricType} onChange={(e) => setState({ ...state, metricType: e.target.value })} /></div>
        <div className="space-y-2"><Label>数值</Label><Input type="number" value={state.metricValue} onChange={(e) => setState({ ...state, metricValue: e.target.value })} /></div>
        <div className="space-y-2"><Label>单位</Label><Input value={state.unit} onChange={(e) => setState({ ...state, unit: e.target.value })} /></div>
        <div className="space-y-2"><Label>记录时间</Label><Input type="datetime-local" value={state.recordedAt} onChange={(e) => setState({ ...state, recordedAt: e.target.value })} /></div>
        <div className="space-y-2 md:col-span-2"><Label>备注</Label><Textarea value={state.notes} onChange={(e) => setState({ ...state, notes: e.target.value })} /></div>
        <div className="md:col-span-2 flex items-center justify-between">
          <p className="text-sm text-slate-500">{message || "这里可录入血糖、睡眠、压力、排便情况、炎症指标等关键健康信号。"}</p>
          <Button onClick={onSubmit} className="rounded-2xl">保存指标</Button>
        </div>
      </CardContent>
    </Card>
  );
}
