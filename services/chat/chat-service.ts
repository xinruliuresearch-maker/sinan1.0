import { demoStore } from "@/lib/store";
import { ChatConversationRecord, ChatMessageRecord, ChatReplyPayload, ChatRole } from "@/lib/types";
import { buildNutritionChatContext, buildNutritionChatPrompt } from "@/services/chat/context-builder";
import { generateNutritionReply } from "@/services/llm";

function nowIso() {
  return new Date().toISOString();
}

function makeTitle(content: string) {
  return content.length > 42 ? `${content.slice(0, 42)}...` : content;
}

export async function listChatConversations(userId: string) {
  return demoStore.chatConversations
    .filter((item) => item.userId === userId)
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
}

export async function getConversationMessages(conversationId: string) {
  return demoStore.chatMessages
    .filter((item) => item.conversationId === conversationId)
    .sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt));
}

function addMessage(conversationId: string, role: ChatRole, content: string) {
  const message: ChatMessageRecord = {
    id: `chat-message-${crypto.randomUUID()}`,
    conversationId,
    role,
    content,
    createdAt: nowIso()
  };
  demoStore.chatMessages.push(message);
  return message;
}

export async function sendChatMessage(args: {
  userId: string;
  message: string;
  conversationId?: string;
  includeContext?: boolean;
}): Promise<ChatReplyPayload> {
  const context = await buildNutritionChatContext(args.userId);
  let conversation =
    (args.conversationId
      ? demoStore.chatConversations.find((item) => item.id === args.conversationId && item.userId === args.userId)
      : undefined) ?? null;

  if (!conversation) {
    conversation = {
      id: `chat-conversation-${crypto.randomUUID()}`,
      userId: args.userId,
      title: makeTitle(args.message),
      createdAt: nowIso(),
      updatedAt: nowIso()
    };
    demoStore.chatConversations.unshift(conversation);
  }

  addMessage(conversation.id, "user", args.message);
  conversation.updatedAt = nowIso();

  const history = (await getConversationMessages(conversation.id)).map((item) => ({
    role: item.role as "user" | "assistant" | "system",
    content: item.content
  }));

  const prompt = buildNutritionChatPrompt({
    context,
    userMessage: args.message,
    conversationHistory: args.includeContext === false ? history.slice(-4) : history.slice(-8)
  });

  const result = await generateNutritionReply({
    messages: [
      { role: "system", content: prompt.system },
      ...prompt.messages
    ],
    contextSummary: context.summaryText,
    rawQuestion: args.message
  });

  addMessage(conversation.id, "assistant", result.reply);
  conversation.updatedAt = nowIso();

  return {
    reply: result.reply,
    usedMock: result.usedMock,
    provider: result.provider,
    conversation,
    messages: await getConversationMessages(conversation.id),
    contextSummary: context
  };
}

export async function clearConversation(conversationId: string) {
  demoStore.chatConversations = demoStore.chatConversations.filter((item) => item.id !== conversationId);
  demoStore.chatMessages = demoStore.chatMessages.filter((item) => item.conversationId !== conversationId);
  return true;
}
