import { DemoStore } from "@/lib/types";
import {
  demoAnalyses,
  demoChatConversations,
  demoChatMessages,
  demoHealthMetrics,
  demoMeals,
  demoProfiles,
  demoReports,
  demoSymptoms,
  demoUsers
} from "@/lib/mock-data";

declare global {
  // eslint-disable-next-line no-var
  var __foodCompassStore: DemoStore | undefined;
}

function createStore(): DemoStore {
  return {
    users: structuredClone(demoUsers),
    profiles: structuredClone(demoProfiles),
    healthMetrics: structuredClone(demoHealthMetrics),
    reports: structuredClone(demoReports),
    meals: structuredClone(demoMeals),
    symptoms: structuredClone(demoSymptoms),
    analyses: structuredClone(demoAnalyses),
    chatConversations: structuredClone(demoChatConversations),
    chatMessages: structuredClone(demoChatMessages)
  };
}

function ensureStoreShape(store: Partial<DemoStore>): DemoStore {
  return {
    users: store.users ?? structuredClone(demoUsers),
    profiles: store.profiles ?? structuredClone(demoProfiles),
    healthMetrics: store.healthMetrics ?? structuredClone(demoHealthMetrics),
    reports: store.reports ?? structuredClone(demoReports),
    meals: store.meals ?? structuredClone(demoMeals),
    symptoms: store.symptoms ?? structuredClone(demoSymptoms),
    analyses: store.analyses ?? structuredClone(demoAnalyses),
    chatConversations: store.chatConversations ?? structuredClone(demoChatConversations),
    chatMessages: store.chatMessages ?? structuredClone(demoChatMessages)
  };
}

export const demoStore = ensureStoreShape(global.__foodCompassStore ?? createStore());

if (!global.__foodCompassStore) {
  global.__foodCompassStore = demoStore;
} else {
  global.__foodCompassStore = ensureStoreShape(global.__foodCompassStore);
}
