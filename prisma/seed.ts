import { PrismaClient } from "@prisma/client";
import { demoAnalyses, demoHealthMetrics, demoMeals, demoProfiles, demoReports, demoSymptoms, demoUsers } from "@/lib/mock-data";

const prisma = new PrismaClient();

async function main() {
  for (const user of demoUsers) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: { name: user.name, passwordHash: user.passwordHash },
      create: user
    });
  }

  for (const profile of demoProfiles) {
    await prisma.userProfile.upsert({
      where: { userId: profile.userId },
      update: {
        ...profile,
        conditions: JSON.stringify(profile.conditions),
        preferences: JSON.stringify(profile.preferences),
        allergies: JSON.stringify(profile.allergies),
        avoidFoods: JSON.stringify(profile.avoidFoods)
      },
      create: {
        ...profile,
        conditions: JSON.stringify(profile.conditions),
        preferences: JSON.stringify(profile.preferences),
        allergies: JSON.stringify(profile.allergies),
        avoidFoods: JSON.stringify(profile.avoidFoods)
      }
    });
  }

  for (const metric of demoHealthMetrics) {
    await prisma.healthMetric.create({ data: metric });
  }

  for (const report of demoReports) {
    await prisma.uploadedReport.create({ data: report });
  }

  for (const meal of demoMeals) {
    await prisma.mealLog.create({
      data: {
        id: meal.id,
        userId: meal.userId,
        mealType: meal.mealType,
        eatenAt: meal.eatenAt,
        notes: meal.notes,
        createdAt: meal.createdAt,
        items: {
          create: meal.items.map((item) => ({
            id: item.id,
            foodName: item.foodName,
            category: item.category,
            amount: item.amount,
            unit: item.unit,
            cookingMethod: item.cookingMethod,
            notes: item.notes
          }))
        }
      }
    });
  }

  for (const symptom of demoSymptoms) {
    await prisma.symptomFeedback.upsert({
      where: { mealLogId: symptom.mealLogId },
      update: symptom,
      create: symptom
    });
  }

  for (const analysis of demoAnalyses) {
    await prisma.analysisReport.create({
      data: {
        ...analysis,
        riskTags: JSON.stringify(analysis.riskTags),
        alternatives: JSON.stringify(analysis.alternatives),
        rawRuleOutput: JSON.stringify(analysis.rawRuleOutput),
        rawAiOutput: JSON.stringify(analysis.rawAiOutput)
      }
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
