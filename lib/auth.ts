import { cookies } from "next/headers";
import { DEFAULT_DEMO_USER_ID, SESSION_COOKIE } from "@/lib/constants";
import { findUserById } from "@/services/auth-service";

export type SessionPayload = {
  userId: string;
  email: string;
};

export function encodeSession(payload: SessionPayload) {
  return Buffer.from(JSON.stringify(payload)).toString("base64url");
}

export function decodeSession(value?: string): SessionPayload | null {
  if (!value) {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(value, "base64url").toString("utf-8")) as SessionPayload;
  } catch {
    return null;
  }
}

export async function getCurrentUserId() {
  const cookieStore = cookies();
  const payload = decodeSession(cookieStore.get(SESSION_COOKIE)?.value);
  if (payload?.userId) {
    const user = await findUserById(payload.userId);
    if (user) {
      return user.id;
    }
  }
  return DEFAULT_DEMO_USER_ID;
}
