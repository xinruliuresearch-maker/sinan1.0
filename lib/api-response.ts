import { NextResponse } from "next/server";

export function ok<T>(data: T, message = "") {
  return NextResponse.json({ success: true, data, message });
}

export function fail(message: string, status = 400, data: unknown = null) {
  return NextResponse.json({ success: false, data, message }, { status });
}
