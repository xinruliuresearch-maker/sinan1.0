import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  FlaskConical,
  HeartPulse,
  MessageSquareMore,
  ShieldCheck,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const capabilities = [
  {
    title: "个体化营养画像",
    description: "整合年龄、疾病背景、饮食偏好、目标与近期健康指标，形成可用于判断的个人基线。",
    icon: HeartPulse
  },
  {
    title: "可解释饮食分析",
    description: "不仅给出是否适合，更说明风险来自哪里、为何触发、应该如何替换与调整。",
    icon: BrainCircuit
  },
  {
    title: "闭环反馈机制",
    description: "将饮食、症状、健康指标和报告串联起来，让系统能够根据反馈持续修正建议。",
    icon: ShieldCheck
  },
  {
    title: "研究型 AI 交互",
    description: "在智能问答中围绕真实记录继续追问，获得更稳妥、结构化、与上下文相关的解释。",
    icon: MessageSquareMore
  }
];

const scenarios = [
  "Crohn's disease / 炎症性肠病人群的饮食耐受管理",
  "血糖控制人群的餐次替换与餐后波动复盘",
  "胃肠敏感用户的症状诱因探索与下一餐调整",
  "科研展示、产品路演、课程答辩与比赛演示"
];

const workflow = [
  "建立用户画像与健康目标",
  "录入健康指标、餐次与饮食细节",
  "填写餐后症状反馈并形成证据链",
  "生成分析报告并在 AI 中继续追问"
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/72 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Food Compass</p>
            <div className="mt-1 text-sm text-slate-500">食以司南 · SiNan Diet OS</div>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <a href="#capabilities">核心能力</a>
            <a href="#workflow">使用流程</a>
            <a href="#scenarios">适用场景</a>
            <a href="#demo">演示入口</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/auth">立即开始</Link>
            </Button>
            <Button asChild>
              <Link href="/overview">进入平台</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-10 pt-20 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
          <div>
            <div className="inline-flex rounded-full border border-cyan-200 bg-cyan-50/90 px-4 py-2 text-xs font-semibold tracking-[0.26em] text-cyan-800">
              AI 个性化营养 · 可解释推荐 · 动态反馈闭环
            </div>
            <h1 className="mt-8 max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight text-slate-950 lg:text-[62px]">
              面向胃肠健康与控糖管理的
              <br />
              AI 闭环饮食决策平台
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              食以司南将用户画像、健康指标、饮食记录、症状反馈与 AI 解释能力整合到同一条工作流中，
              既适合科研展示与项目答辩，也适合作为后续产品化的高质量 MVP 基础。
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-12 rounded-2xl px-6">
                <Link href="/overview">
                  进入平台工作台
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="h-12 rounded-2xl px-6">
                <Link href="/copilot">体验智能问答</Link>
              </Button>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              <Card className="border-slate-200/80 bg-white/78 shadow-sm">
                <CardContent className="p-5">
                  <div className="text-3xl font-semibold tracking-tight text-slate-950">双层</div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">规则引擎与 LLM 总结分层实现，便于解释与扩展。</p>
                </CardContent>
              </Card>
              <Card className="border-slate-200/80 bg-white/78 shadow-sm">
                <CardContent className="p-5">
                  <div className="text-3xl font-semibold tracking-tight text-slate-950">7 天</div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">趋势看板持续展示适配评分、症状变化与风险聚集。</p>
                </CardContent>
              </Card>
              <Card className="border-slate-200/80 bg-white/78 shadow-sm">
                <CardContent className="p-5">
                  <div className="text-3xl font-semibold tracking-tight text-slate-950">本地 AI</div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">兼容本机 DeepSeek / Ollama / OpenAI 风格接口。</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card className="overflow-hidden border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f2f8fa_100%)] shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="flex items-center gap-3 text-xl">
                <FlaskConical className="h-5 w-5 text-cyan-700" />
                平台闭环机制预览
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 p-6">
              <div className="rounded-[24px] border border-slate-200 bg-white p-5">
                <div className="text-xs font-semibold tracking-[0.28em] text-slate-400">输入层</div>
                <div className="mt-3 text-sm leading-7 text-slate-700">
                  用户画像、体检报告、健康指标、餐次结构、症状反馈与长期目标共同构成判断上下文。
                </div>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-white p-5">
                <div className="text-xs font-semibold tracking-[0.28em] text-slate-400">决策层</div>
                <div className="mt-3 text-sm leading-7 text-slate-700">
                  规则命中先识别风险标签，再由 AI 生成更自然、稳妥、带原因解释的饮食分析结论。
                </div>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-white p-5">
                <div className="text-xs font-semibold tracking-[0.28em] text-slate-400">反馈层</div>
                <div className="mt-3 text-sm leading-7 text-slate-700">
                  新一轮症状与健康变化会反向进入系统，影响下一餐建议、趋势判断与问答上下文。
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section id="capabilities" className="mx-auto max-w-7xl px-6 py-10">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">核心能力</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              不只是记录工具，而是围绕“为什么”展开的饮食决策系统
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="border-slate-200/80 bg-white/86 shadow-sm">
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-800">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-7 text-slate-600">{item.description}</CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="workflow" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">使用流程</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">从输入到建议，再到反馈与再次调整</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-4">
            {workflow.map((step, index) => (
              <Card key={step} className="border-slate-200/80 bg-white/82">
                <CardContent className="p-6">
                  <div className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">步骤 {index + 1}</div>
                  <div className="mt-3 text-lg font-medium leading-8 text-slate-900">{step}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="scenarios" className="mx-auto max-w-7xl px-6 pb-20">
          <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
            <Card className="border-slate-200/80 bg-white/85">
              <CardHeader>
                <CardTitle>适用场景</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {scenarios.map((scenario) => (
                  <div key={scenario} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700">
                    {scenario}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card id="demo" className="border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbfd_100%)]">
              <CardHeader>
                <CardTitle>演示路径</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <Link href="/overview" className="rounded-[24px] border border-slate-200 bg-white p-5 transition hover:border-cyan-200 hover:shadow-soft">
                  <div className="text-sm font-semibold text-slate-900">查看总览</div>
                  <div className="mt-2 text-sm leading-7 text-slate-600">在一个界面看到今日饮食、症状、风险、指标和快捷动作。</div>
                </Link>
                <Link href="/analysis" className="rounded-[24px] border border-slate-200 bg-white p-5 transition hover:border-cyan-200 hover:shadow-soft">
                  <div className="text-sm font-semibold text-slate-900">阅读分析报告</div>
                  <div className="mt-2 text-sm leading-7 text-slate-600">展示适配评分、命中规则、风险标签、替代建议与下一餐建议。</div>
                </Link>
                <Link href="/copilot" className="rounded-[24px] border border-slate-200 bg-white p-5 transition hover:border-cyan-200 hover:shadow-soft">
                  <div className="text-sm font-semibold text-slate-900">进入智能问答</div>
                  <div className="mt-2 text-sm leading-7 text-slate-600">围绕真实记录追问“为什么不适合吃”“下一餐怎么改”等关键问题。</div>
                </Link>
                <Link href="/dashboard" className="rounded-[24px] border border-slate-200 bg-white p-5 transition hover:border-cyan-200 hover:shadow-soft">
                  <div className="text-sm font-semibold text-slate-900">打开趋势看板</div>
                  <div className="mt-2 text-sm leading-7 text-slate-600">可视化展示 7 天评分波动、症状变化、风险分布与关键健康信号。</div>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>食以司南 · Food Compass / SiNan Diet OS</div>
          <div>面向健康科技展示、科研验证与产品迭代的可解释饮食决策平台。</div>
        </div>
      </footer>
    </div>
  );
}
