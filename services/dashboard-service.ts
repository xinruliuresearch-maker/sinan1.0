import { DashboardSummary } from "@/lib/types";
import { displayCategory, displayRiskLabel } from "@/lib/utils";
import { listAnalysisReports } from "@/services/analysis-service";
import { listHealthMetrics } from "@/services/health-service";
import { listMeals } from "@/services/meal-service";
import { listReports } from "@/services/report-service";
import { listSymptoms } from "@/services/symptom-service";

export async function getDashboardSummary(userId: string): Promise<DashboardSummary> {
  const [analyses, symptoms, meals, metrics, reports] = await Promise.all([
    listAnalysisReports(userId),
    listSymptoms(userId),
    listMeals(userId),
    listHealthMetrics(userId),
    listReports(userId)
  ]);

  const recentAnalyses = analyses.slice(0, 7).reverse();
  const recentSymptoms = symptoms.slice(0, 7).reverse();
  const recentMetrics = metrics.slice(0, 7).reverse();

  const categoryMap = new Map<string, number>();
  const riskMap = new Map<string, number>();

  meals.forEach((meal) => {
    meal.items.forEach((item) => {
      categoryMap.set(item.category, (categoryMap.get(item.category) ?? 0) + 1);
    });
  });

  analyses.forEach((analysis) => {
    analysis.riskTags.forEach((tag) => {
      riskMap.set(tag, (riskMap.get(tag) ?? 0) + 1);
    });
  });

  const averageScore =
    analyses.length > 0 ? Math.round(analyses.reduce((sum, item) => sum + item.score, 0) / analyses.length) : 0;
  const symptomBurden =
    symptoms.length > 0
      ? Number(
          (
            symptoms.reduce((sum, item) => sum + item.bloating + item.abdominalPain + item.diarrhea, 0) /
            symptoms.length
          ).toFixed(1)
        )
      : 0;

  const latestGlucose = metrics.find((item) => item.metricType.toLowerCase().includes("glucose"))?.metricValue;
  const latestMeal = meals[0] ?? null;
  const latestSymptoms = symptoms[0] ?? null;
  const latestMetric = metrics[0] ?? null;
  const latestAnalysis = analyses[0] ?? null;
  const activeRiskCount = latestAnalysis?.riskTags.length ?? 0;

  const quickInsights = [
    latestAnalysis
      ? `最新饮食适配评分为 ${latestAnalysis.score}，当前活跃风险标签 ${latestAnalysis.riskTags.length || 0} 个。`
      : "最近还没有生成新的 AI 分析报告。",
    latestSymptoms
      ? `近期症状主要集中在腹胀 ${latestSymptoms.bloating}/10 与腹痛 ${latestSymptoms.abdominalPain}/10。`
      : "最近暂无新的症状反馈记录。",
    latestGlucose
      ? `最近一次血糖相关指标为 ${latestGlucose}，建议持续关注碳水质量与餐次结构。`
      : "最近记录中尚未发现血糖相关指标。"
  ];

  return {
    stats: {
      averageScore,
      symptomBurden,
      mealsLogged: meals.length,
      latestGlucose,
      activeRiskCount,
      reportsUploaded: reports.length
    },
    todaySummary: {
      mealCount: meals.filter((item) => item.eatenAt.slice(0, 10) === new Date().toISOString().slice(0, 10)).length,
      latestMeal,
      latestSymptoms,
      latestMetric,
      latestAnalysis
    },
    scoreTrend: recentAnalyses.map((item) => ({
      date: item.createdAt.slice(5, 10),
      score: item.score
    })),
    symptomTrend: recentSymptoms.map((item) => ({
      date: item.createdAt.slice(5, 10),
      symptomScore: item.bloating + item.abdominalPain + item.diarrhea
    })),
    categoryFrequency: [...categoryMap.entries()].map(([category, count]) => ({ category: displayCategory(category), count })),
    riskDistribution: [...riskMap.entries()].map(([label, value]) => ({ label: displayRiskLabel(label), value })),
    metricTrend: recentMetrics.map((item) => ({
      date: item.recordedAt.slice(5, 10),
      value: item.metricValue,
      type: item.metricType
    })),
    recentMeals: meals.slice(0, 4),
    recentAnalyses: analyses.slice(0, 4),
    quickInsights
  };
}
