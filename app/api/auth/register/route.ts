import { cookies } from "next/headers";
import { fail, ok } from "@/lib/api-response";
import { encodeSession } from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/constants";
import { findUserByEmail, registerUser } from "@/services/auth-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.email || !body.password || !body.name) {
      return fail("请填写姓名、邮箱和密码", 400);
    }

    const existing = await findUserByEmail(body.email);
    if (existing) {
      return fail("邮箱已存在", 409);
    }

    const user = await registerUser(body);
    cookies().set(SESSION_COOKIE, encodeSession({ userId: user.id, email: user.email }), {
      httpOnly: true,
      sameSite: "lax",
      path: "/"
    });
    return ok({ id: user.id, email: user.email, name: user.name }, "注册成功");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "注册失败", 500);
  }
}
