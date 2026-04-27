import { cookies } from "next/headers";
import { fail, ok } from "@/lib/api-response";
import { encodeSession } from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/constants";
import { verifyUser } from "@/services/auth-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user = await verifyUser(body.email, body.password);
    if (!user) {
      return fail("邮箱或密码错误", 401);
    }

    cookies().set(SESSION_COOKIE, encodeSession({ userId: user.id, email: user.email }), {
      httpOnly: true,
      sameSite: "lax",
      path: "/"
    });
    return ok({ id: user.id, email: user.email, name: user.name }, "登录成功");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "登录失败", 500);
  }
}
