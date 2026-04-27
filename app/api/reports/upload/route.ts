import { fail, ok } from "@/lib/api-response";
import { getCurrentUserId } from "@/lib/auth";
import { uploadReport } from "@/services/report-service";

export async function POST(request: Request) {
  try {
    const userId = await getCurrentUserId();
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return fail("请上传 PDF 或图片文件", 400);
    }

    const report = await uploadReport(userId, file);
    return ok(report, "报告上传成功");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "上传失败", 500);
  }
}
