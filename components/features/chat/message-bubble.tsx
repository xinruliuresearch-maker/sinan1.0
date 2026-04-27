"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ChatMessageRecord } from "@/lib/types";
import { cn, formatDateTime } from "@/lib/utils";

export function MessageBubble({ message }: { message: ChatMessageRecord }) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-[24px] border px-5 py-4 text-sm leading-7 shadow-sm",
          isUser
            ? "border-cyan-200 bg-[linear-gradient(180deg,#effcfd_0%,#e7f7f8_100%)] text-slate-900"
            : "border-slate-200 bg-white text-slate-700"
        )}
      >
        <div className="mb-2 flex items-center justify-between gap-4 text-[11px] tracking-[0.24em] text-slate-400">
          <span>{isUser ? "用户" : "智能助手"}</span>
          <span>{formatDateTime(message.createdAt)}</span>
        </div>
        <div className="prose prose-sm max-w-none prose-headings:text-slate-900 prose-p:text-slate-700 prose-strong:text-slate-900 prose-li:text-slate-700">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
