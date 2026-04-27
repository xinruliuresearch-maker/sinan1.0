import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateTime(input: string | Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(input));
}

export function formatDate(input: string | Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric"
  }).format(new Date(input));
}

const mealTypeMap: Record<string, string> = {
  Breakfast: "早餐",
  Lunch: "午餐",
  Dinner: "晚餐",
  Snack: "加餐",
  早餐: "早餐",
  午餐: "午餐",
  晚餐: "晚餐",
  加餐: "加餐"
};

const metricTypeMap: Record<string, string> = {
  "Fasting glucose": "空腹血糖",
  "Post-meal glucose": "餐后血糖",
  Sleep: "睡眠",
  Stress: "压力水平",
  "Bowel movement": "排便情况",
  "Inflammation marker": "炎症指标",
  空腹血糖: "空腹血糖",
  餐后血糖: "餐后血糖",
  睡眠: "睡眠",
  压力水平: "压力水平",
  排便情况: "排便情况",
  炎症指标: "炎症指标"
};

const riskLabelMap: Record<string, string> = {
  "High glycemic load": "高糖负荷",
  "Possible gut irritation": "可能刺激肠道",
  "High fat load": "油脂负担偏高",
  "Fiber intolerance risk": "纤维不耐受风险",
  "Lactose risk": "乳糖风险",
  "Cold-trigger risk": "冷饮刺激风险",
  "Refined carb excess": "精制碳水偏高",
  "Meal imbalance": "餐次结构失衡",
  "Inflammation watch": "炎症关注"
};

const categoryMap: Record<string, string> = {
  Carb: "碳水",
  Protein: "蛋白质",
  Vegetable: "蔬菜",
  Drink: "饮品",
  Fruit: "水果"
};

const goalMap: Record<string, string> = {
  "GI symptom relief": "缓解胃肠不适",
  "Glucose control": "控糖",
  "Weight gain": "增重",
  "Fat loss": "减脂",
  "Daily wellness": "日常健康"
};

const conditionMap: Record<string, string> = {
  "Crohn's disease": "克罗恩病",
  "GI sensitivity": "胃肠敏感",
  Prediabetes: "糖代谢异常前期",
  "Glucose variability": "血糖波动偏高"
};

export function displayMealType(value: string) {
  return mealTypeMap[value] ?? value;
}

export function displayMetricType(value: string) {
  return metricTypeMap[value] ?? value;
}

export function displayRiskLabel(value: string) {
  return riskLabelMap[value] ?? value;
}

export function displayCategory(value: string) {
  return categoryMap[value] ?? value;
}

export function displayGoal(value: string) {
  return goalMap[value] ?? value;
}

export function displayCondition(value: string) {
  return conditionMap[value] ?? value;
}
