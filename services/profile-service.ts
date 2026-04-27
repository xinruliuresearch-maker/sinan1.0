import { prisma } from "@/lib/prisma";
import { demoStore } from "@/lib/store";
import { UserProfileRecord } from "@/lib/types";

function nowIso() {
  return new Date().toISOString();
}

function serializeList(value: string[]) {
  return JSON.stringify(value);
}

function parseList(value: string | null | undefined) {
  if (!value) {
    return [];
  }

  try {
    return JSON.parse(value) as string[];
  } catch {
    return [];
  }
}

export async function getProfileByUserId(userId: string): Promise<UserProfileRecord | null> {
  if (prisma) {
    const profile = await prisma.userProfile.findUnique({ where: { userId } });
    if (!profile) {
      return null;
    }

    return {
      ...profile,
      conditions: parseList(profile.conditions),
      preferences: parseList(profile.preferences),
      allergies: parseList(profile.allergies),
      avoidFoods: parseList(profile.avoidFoods),
      createdAt: profile.createdAt.toISOString(),
      updatedAt: profile.updatedAt.toISOString()
    };
  }

  return demoStore.profiles.find((item) => item.userId === userId) ?? null;
}

export async function upsertProfile(
  userId: string,
  input: Omit<UserProfileRecord, "id" | "userId" | "createdAt" | "updatedAt">
) {
  if (prisma) {
    const profile = await prisma.userProfile.upsert({
      where: { userId },
      update: {
        ...input,
        conditions: serializeList(input.conditions),
        preferences: serializeList(input.preferences),
        allergies: serializeList(input.allergies),
        avoidFoods: serializeList(input.avoidFoods)
      },
      create: {
        userId,
        ...input,
        conditions: serializeList(input.conditions),
        preferences: serializeList(input.preferences),
        allergies: serializeList(input.allergies),
        avoidFoods: serializeList(input.avoidFoods)
      }
    });

    return {
      ...profile,
      conditions: parseList(profile.conditions),
      preferences: parseList(profile.preferences),
      allergies: parseList(profile.allergies),
      avoidFoods: parseList(profile.avoidFoods),
      createdAt: profile.createdAt.toISOString(),
      updatedAt: profile.updatedAt.toISOString()
    };
  }

  const existing = demoStore.profiles.find((item) => item.userId === userId);
  if (existing) {
    Object.assign(existing, input, { updatedAt: nowIso() });
    return existing;
  }

  const created: UserProfileRecord = {
    id: `profile-${crypto.randomUUID()}`,
    userId,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    ...input
  };
  demoStore.profiles.unshift(created);
  return created;
}
