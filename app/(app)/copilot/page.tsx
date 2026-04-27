import { ChatWorkspace } from "@/components/features/chat/chat-workspace";
import { Topbar } from "@/components/layout/topbar";
import { getCurrentUserId } from "@/lib/auth";
import { getConversationMessages, listChatConversations } from "@/services/chat/chat-service";

export default async function CopilotPage({
  searchParams
}: {
  searchParams?: { draft?: string };
}) {
  const userId = await getCurrentUserId();
  const conversations = await listChatConversations(userId);
  const initialBundles = await Promise.all(
    conversations.map(async (conversation) => ({
      conversation,
      messages: await getConversationMessages(conversation.id)
    }))
  );

  return (
    <div>
      <Topbar
        title="智能饮食问答"
        subtitle="基于你的画像、近期健康指标、饮食记录、症状反馈与分析报告进行解释型问答。"
      />
      <div className="p-6">
        <ChatWorkspace initialBundles={initialBundles} initialDraft={searchParams?.draft} />
      </div>
    </div>
  );
}
