import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div>
      <Topbar title="系统设置" subtitle="查看运行模式、本地模型连接方式与当前项目的扩展策略。" />
      <div className="grid gap-6 p-6 xl:grid-cols-2">
        <Card className="border-slate-200/80 bg-white/84">
          <CardHeader><CardTitle>运行模式说明</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm leading-7 text-slate-600">
            <p>1. 未配置 `LOCAL_LLM_PROVIDER` 时，智能问答会自动回退为 mock 演示模式。</p>
            <p>2. 当 `ENABLE_PRISMA=true` 时，数据层会从内存 mock 切换到 Prisma 持久化存储。</p>
            <p>3. 规则、AI provider、上下文组装与页面层已经分离，便于继续接入 OpenAI、DeepSeek API、RAG 或知识图谱。</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200/80 bg-white/84">
          <CardHeader><CardTitle>本地模型接入</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm leading-7 text-slate-600">
            <p>1. 使用 Ollama 时，配置 `LOCAL_LLM_PROVIDER=ollama` 并将地址指向本机服务。</p>
            <p>2. 使用 OpenAI 风格本地服务时，可设置 `LOCAL_LLM_PROVIDER=openai-compatible`。</p>
            <p>3. `LOCAL_LLM_MODEL` 需要填写你当前部署的模型名，例如 `deepseek-r1:8b`。</p>
            <p>4. 若本地接口不可达，系统会优雅降级为 mock 回复，并在界面状态中明确提示。</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
