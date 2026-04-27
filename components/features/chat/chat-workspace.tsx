"use client";

import { useMemo, useState, useTransition } from "react";
import { Eraser, SendHorizonal, Sparkles } from "lucide-react";
import { QUICK_CHAT_PROMPTS } from "@/lib/constants";
import { ChatConversationRecord, ChatMessageRecord } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { MessageBubble } from "@/components/features/chat/message-bubble";
import { cn } from "@/lib/utils";

type ConversationBundle = {
  conversation: ChatConversationRecord;
  messages: ChatMessageRecord[];
};

export function ChatWorkspace({
  initialBundles,
  initialDraft
}: {
  initialBundles: ConversationBundle[];
  initialDraft?: string;
}) {
  const [bundles, setBundles] = useState(initialBundles);
  const [activeConversationId, setActiveConversationId] = useState(initialBundles[0]?.conversation.id ?? "");
  const [draft, setDraft] = useState(initialDraft ?? "");
  const [status, setStatus] = useState("你可以询问近期饮食风险、症状诱因、下一餐调整或更适合的替代方案。");
  const [isPending, startTransition] = useTransition();

  const activeBundle = useMemo(
    () => bundles.find((item) => item.conversation.id === activeConversationId) ?? null,
    [activeConversationId, bundles]
  );

  function applyResult(result: {
    conversation: ChatConversationRecord;
    messages: ChatMessageRecord[];
    usedMock: boolean;
    provider: string;
  }) {
    setBundles((current) => {
      const existing = current.find((item) => item.conversation.id === result.conversation.id);
      if (!existing) {
        return [{ conversation: result.conversation, messages: result.messages }, ...current];
      }
      return current.map((item) =>
        item.conversation.id === result.conversation.id
          ? { conversation: result.conversation, messages: result.messages }
          : item
      );
    });
    setActiveConversationId(result.conversation.id);
    setStatus(
      result.usedMock
        ? "当前本地模型不可用，系统已自动回退为演示回答。"
        : `当前回答由 ${result.provider} 提供。`
    );
  }

  function handleSend(message: string) {
    if (!message.trim()) {
      return;
    }

    startTransition(async () => {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          conversationId: activeConversationId || undefined,
          includeContext: true
        })
      });
      const data = await response.json();
      if (data.success) {
        applyResult(data.data);
        setDraft("");
      } else {
        setStatus(data.message || "问答请求失败。");
      }
    });
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <Card className="border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbfd_100%)] shadow-sm">
        <CardHeader>
          <CardTitle>会话与快捷问题</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="rounded-[24px] border border-cyan-100 bg-cyan-50/70 p-4 text-sm leading-7 text-slate-700">
            该问答模块不是普通聊天，而是基于近期饮食、健康指标、症状与报告的上下文增强问答。
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-slate-400">快捷提问</p>
            <div className="space-y-2">
              {QUICK_CHAT_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm leading-6 text-slate-700 transition hover:border-cyan-200 hover:bg-cyan-50"
                  onClick={() => setDraft(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold tracking-[0.28em] text-slate-400">历史会话</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setActiveConversationId("");
                  setDraft("");
                  setStatus("已开启新的问答线程。");
                }}
              >
                新建
              </Button>
            </div>
            <div className="space-y-2">
              {bundles.map((bundle) => (
                <button
                  key={bundle.conversation.id}
                  type="button"
                  onClick={() => setActiveConversationId(bundle.conversation.id)}
                  className={cn(
                    "w-full rounded-2xl border px-4 py-3 text-left transition",
                    activeConversationId === bundle.conversation.id
                      ? "border-cyan-200 bg-cyan-50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  )}
                >
                  <div className="text-sm font-medium text-slate-900">{bundle.conversation.title}</div>
                  <div className="mt-1 text-xs text-slate-500">{bundle.messages.length} 条消息</div>
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-slate-200/80 bg-white/88 shadow-sm">
        <CardHeader className="border-b border-slate-100 pb-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-700" />
                AI 饮食 Copilot
              </CardTitle>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                你可以询问为什么某一餐可能导致不适、如何设计更稳妥的下一餐、或者总结近期的关键风险模式。
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              {status}
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex min-h-[760px] flex-col gap-4 p-0">
          <div className="flex-1 space-y-4 overflow-y-auto bg-[linear-gradient(180deg,#fcfeff_0%,#f8fbfc_100%)] px-6 py-6">
            {activeBundle?.messages?.length ? (
              activeBundle.messages.map((message) => <MessageBubble key={message.id} message={message} />)
            ) : (
              <div className="rounded-[30px] border border-dashed border-slate-300 bg-white px-6 py-10 text-sm leading-7 text-slate-600">
                可以从这样的问题开始：
                <br />
                “请解释我最近这顿饭为什么可能引发腹胀，并给出下一餐更稳妥的替代方案。”
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 bg-white px-6 py-5">
            <div className="rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#fbfdfe_100%)] p-3 shadow-sm">
              <Textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleSend(draft);
                  }
                }}
                placeholder="请输入你的问题，例如：这顿饭为什么不适合 Crohn's disease，下一餐应该怎么调整？"
                className="min-h-[120px] resize-none border-0 p-3 shadow-none focus-visible:ring-0"
              />
              <div className="flex items-center justify-between border-t border-slate-100 px-3 pt-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setDraft("");
                    setActiveConversationId("");
                    setStatus("已清空当前输入，并准备新的会话。");
                  }}
                >
                  <Eraser className="mr-2 h-4 w-4" />
                  清空
                </Button>
                <Button onClick={() => handleSend(draft)} disabled={isPending || !draft.trim()} className="rounded-2xl">
                  <SendHorizonal className="mr-2 h-4 w-4" />
                  {isPending ? "发送中..." : "发送"}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
