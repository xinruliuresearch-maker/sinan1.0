import { callMockLLM } from "@/services/llm/providers/mock";
import { callDeepSeekLocal } from "@/services/llm/providers/deepseek-local";

export async function generateNutritionReply(input: {
  messages: { role: "system" | "user" | "assistant"; content: string }[];
  contextSummary: string;
  rawQuestion: string;
}) {
  const provider = process.env.LOCAL_LLM_PROVIDER || "mock";

  if (provider !== "mock") {
    try {
      const result = await callDeepSeekLocal({
        messages: input.messages,
        temperature: 0.4
      });
      return {
        reply: result.content,
        usedMock: false,
        provider
      };
    } catch (error) {
      const fallback = await callMockLLM({
        message: input.rawQuestion,
        summary: input.contextSummary
      });
      return {
        reply: `> 当前本地模型不可用，已回退到演示回答。\n> 原因：${error instanceof Error ? error.message : "未知本地模型错误"}\n\n${fallback.content}`,
        usedMock: true,
        provider: "mock"
      };
    }
  }

  const fallback = await callMockLLM({
    message: input.rawQuestion,
    summary: input.contextSummary
  });

  return {
    reply: fallback.content,
    usedMock: true,
    provider: "mock"
  };
}
