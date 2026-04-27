"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function MealForm() {
  const [message, setMessage] = useState("");
  const [state, setState] = useState({
    mealType: "午餐",
    eatenAt: "",
    notes: "",
    foodName: "",
    category: "",
    amount: "",
    unit: "",
    cookingMethod: "",
    itemNotes: ""
  });

  async function handleSubmit() {
    const response = await fetch("/api/meals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mealType: state.mealType,
        eatenAt: state.eatenAt || new Date().toISOString(),
        notes: state.notes,
        items: [
          {
            id: "temp",
            mealLogId: "temp",
            foodName: state.foodName,
            category: state.category,
            amount: Number(state.amount || 0),
            unit: state.unit,
            cookingMethod: state.cookingMethod,
            notes: state.itemNotes
          }
        ]
      })
    });
    const data = await response.json();
    setMessage(data.message || "已保存");
  }

  return (
    <Card className="border-slate-200/80 bg-white/84">
      <CardHeader>
        <CardTitle>新增餐次记录</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2"><Label>餐次</Label><Input value={state.mealType} onChange={(e) => setState({ ...state, mealType: e.target.value })} /></div>
        <div className="space-y-2"><Label>日期时间</Label><Input type="datetime-local" value={state.eatenAt} onChange={(e) => setState({ ...state, eatenAt: e.target.value })} /></div>
        <div className="space-y-2"><Label>食物名称</Label><Input value={state.foodName} onChange={(e) => setState({ ...state, foodName: e.target.value })} /></div>
        <div className="space-y-2"><Label>分类</Label><Input value={state.category} onChange={(e) => setState({ ...state, category: e.target.value })} /></div>
        <div className="space-y-2"><Label>数量</Label><Input type="number" value={state.amount} onChange={(e) => setState({ ...state, amount: e.target.value })} /></div>
        <div className="space-y-2"><Label>单位</Label><Input value={state.unit} onChange={(e) => setState({ ...state, unit: e.target.value })} /></div>
        <div className="space-y-2"><Label>烹饪方式</Label><Input value={state.cookingMethod} onChange={(e) => setState({ ...state, cookingMethod: e.target.value })} /></div>
        <div className="space-y-2 md:col-span-2"><Label>餐次备注</Label><Textarea value={state.notes} onChange={(e) => setState({ ...state, notes: e.target.value })} /></div>
        <div className="space-y-2 md:col-span-2"><Label>食物备注</Label><Textarea value={state.itemNotes} onChange={(e) => setState({ ...state, itemNotes: e.target.value })} /></div>
        <div className="md:col-span-2 flex items-center justify-between">
          <p className="text-sm text-slate-500">{message || "当前版本以单餐单主食物项录入为主，数据结构已为多食物扩展预留。"}</p>
          <Button onClick={handleSubmit} className="rounded-2xl">保存餐次</Button>
        </div>
      </CardContent>
    </Card>
  );
}
