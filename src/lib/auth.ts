import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "admin_session";

function expectedToken() {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) throw new Error("ADMIN_PASSWORD 환경변수가 없습니다.");
  return createHmac("sha256", pw).update("cleaning-supplies-admin").digest("hex");
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkPassword(input: string) {
  return safeEqual(input, process.env.ADMIN_PASSWORD ?? "");
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  return !!token && safeEqual(token, expectedToken());
}

export async function setAdminCookie() {
  (await cookies()).set(COOKIE, expectedToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminCookie() {
  (await cookies()).delete(COOKIE);
}
