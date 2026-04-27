"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ReportUpload() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);

  async function onUpload() {
    if (!file) {
      setMessage("请先选择要上传的文件。");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch("/api/reports/upload", {
      method: "POST",
      body: formData
    });
    const data = await response.json();
    setMessage(data.message || "已上传");
  }

  return (
    <Card className="border-slate-200/80 bg-white/84">
      <CardHeader>
        <CardTitle>上传体检报告</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <input type="file" accept=".pdf,image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">{message || "当前版本仅保存文件和元数据，OCR 与深度解析留待下一阶段扩展。"}</p>
          <Button onClick={onUpload} className="rounded-2xl">上传文件</Button>
        </div>
      </CardContent>
    </Card>
  );
}
