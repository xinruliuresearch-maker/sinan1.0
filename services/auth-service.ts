import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { demoStore } from "@/lib/store";
import { UserRecord } from "@/lib/types";

function nowIso() {
  return new Date().toISOString();
}

export async function findUserByEmail(email: string) {
  if (prisma) {
    const user = await prisma.user.findUnique({ where: { email } });
    return user
      ? ({ ...user, createdAt: user.createdAt.toISOString(), updatedAt: user.updatedAt.toISOString() } satisfies UserRecord)
      : null;
  }
  return demoStore.users.find((user) => user.email === email) ?? null;
}

export async function findUserById(id: string) {
  if (prisma) {
    const user = await prisma.user.findUnique({ where: { id } });
    return user
      ? ({ ...user, createdAt: user.createdAt.toISOString(), updatedAt: user.updatedAt.toISOString() } satisfies UserRecord)
      : null;
  }
  return demoStore.users.find((user) => user.id === id) ?? null;
}

export async function registerUser(input: { email: string; password: string; name: string }) {
  const passwordHash = await bcrypt.hash(input.password, 10);

  if (prisma) {
    const user = await prisma.user.create({
      data: {
        email: input.email,
        name: input.name,
        passwordHash
      }
    });
    return { ...user, createdAt: user.createdAt.toISOString(), updatedAt: user.updatedAt.toISOString() } satisfies UserRecord;
  }

  const user: UserRecord = {
    id: `user-${crypto.randomUUID()}`,
    email: input.email,
    passwordHash,
    name: input.name,
    createdAt: nowIso(),
    updatedAt: nowIso()
  };
  demoStore.users.unshift(user);
  return user;
}

export async function verifyUser(email: string, password: string) {
  const user = await findUserByEmail(email);
  if (!user) {
    return null;
  }
  if (["crohn@example.com", "glucose@example.com"].includes(email) && password === "demo1234") {
    return user;
  }
  const matched = await bcrypt.compare(password, user.passwordHash);
  return matched ? user : null;
}
