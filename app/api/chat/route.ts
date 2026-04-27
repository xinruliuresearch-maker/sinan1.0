import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { sendChatMessage } from "@/services/chat/chat-service";

export async function POST(request: Request) {
  try {
    const userId = await getCurrentUserId();
    const body = await request.json();
    if (!body.message?.trim()) {
      return fail("请输入问题内容。", 400);
    }

    const data = await sendChatMessage({
      userId,
      message: body.message,
      conversationId: body.conversationId,
      includeContext: body.includeContext !== false
    });

    return ok(data, "问答结果已生成。");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "问答请求失败。", 500);
  }
}
