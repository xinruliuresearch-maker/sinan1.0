import { NutritionChatContext } from "@/lib/types";
import { findUserById } from "@/services/auth-service";
import { listAnalysisReports } from "@/services/analysis-service";
import { listHealthMetrics } from "@/services/health-service";
import { listMeals } from "@/services/meal-service";
import { getProfileByUserId } from "@/services/profile-service";
import { listSymptoms } from "@/services/symptom-service";

export async function buildNutritionChatContext(userId: string): Promise<NutritionChatContext> {
  const [user, profile, metrics, meals, symptoms, analyses] = await Promise.all([
    findUserById(userId),
    getProfileByUserId(userId),
    listHealthMetrics(userId),
    listMeals(userId),
    listSymptoms(userId),
    listAnalysisReports(userId)
  ]);

  const context: NutritionChatContext = {
    user: {
      name: user?.name ?? "演示用户",
      goal: profile?.goal ?? null,
      conditions: profile?.conditions ?? [],
      allergies: profile?.allergies ?? [],
      avoidFoods: profile?.avoidFoods ?? []
    },
    recentMetrics: metrics.slice(0, 6),
    recentMeals: meals.slice(0, 5),
    recentSymptoms: symptoms.slice(0, 5),
    recentAnalyses: analyses.slice(0, 4),
    summaryText: ""
  };

  context.summaryText = [
    `用户：${context.user.name}`,
    `目标：${context.user.goal ?? "未说明"}`,
    `健康状况：${context.user.conditions.join("、") || "无"}`,
    `忌口食物：${context.user.avoidFoods.join("、") || "无"}`,
    `近期指标：${context.recentMetrics.map((item) => `${item.metricType} ${item.metricValue}${item.unit}`).join(" | ") || "无"}`,
    `近期餐次：${context.recentMeals.map((meal) => `${meal.mealType}：${meal.items.map((item) => item.foodName).join("、")}`).join(" | ") || "无"}`,
    `近期症状：${context.recentSymptoms.map((item) => `腹胀 ${item.bloating}/10，腹痛 ${item.abdominalPain}/10，整体 ${item.overallScore}/10`).join(" | ") || "无"}`,
    `近期分析：${context.recentAnalyses.map((item) => `评分 ${item.score}，风险 ${item.riskTags.join("、") || "无"}`).join(" | ") || "无"}`
  ].join("\n");

  return context;
}

export function buildNutritionChatPrompt(args: {
  context: NutritionChatContext;
  userMessage: string;
  conversationHistory: { role: "user" | "assistant" | "system"; content: string }[];
}) {
  const { context, userMessage, conversationHistory } = args;

  return {
    system: [
      "你是一名面向胃肠敏感、控糖管理与慢病饮食调整场景的可解释营养助手。",
      "请尽量基于提供的真实用户记录回答问题。",
      "不要给出绝对化诊断，也不要夸大确定性。",
      "回答时要解释为什么某顿饭或某种模式可能有问题。",
      "优先给出可执行的餐次级调整和替代方案。",
      "请使用专业、稳妥、清晰、结构化的中文。"
    ].join(" "),
    messages: [
      {
        role: "system" as const,
        content: `用户上下文：\n${context.summaryText}`
      },
      ...conversationHistory,
      {
        role: "user" as const,
        content: userMessage
      }
    ]
  };
}
