"use server";

import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { getClasses, getItems } from "@/lib/data";
import { checkPassword, clearAdminCookie, setAdminCookie } from "@/lib/auth";

export type SaveState = { ok: boolean; message: string } | null;

export async function saveClassRequest(
  _prev: SaveState,
  formData: FormData,
): Promise<SaveState> {
  const className = String(formData.get("class_name") ?? "");
  const [classes, items] = await Promise.all([getClasses(), getItems()]);
  if (!classes.some((c) => c.name === className)) {
    return { ok: false, message: "학반 정보가 올바르지 않습니다." };
  }

  const rows = [];
  for (const item of items) {
    const raw = String(formData.get(`item_${item.id}`) ?? "").trim();
    const qty = raw === "" ? 0 : Number(raw);
    if (!Number.isInteger(qty) || qty < 0 || qty > 999) {
      return { ok: false, message: `'${item.name}' 수량은 0~999 사이 정수로 입력해 주세요.` };
    }
    rows.push({
      class_name: className,
      item_id: item.id,
      quantity: qty,
      updated_at: new Date().toISOString(),
    });
  }

  const teacher = String(formData.get("teacher") ?? "").trim().slice(0, 30);
  const note = String(formData.get("note") ?? "").trim().slice(0, 500);
  if (!teacher) return { ok: false, message: "담임 선생님 이름을 입력해 주세요." };

  const db = createAdminClient();
  const r1 = await db.from("requests").upsert(rows);
  if (r1.error) return { ok: false, message: "저장 중 오류가 발생했습니다: " + r1.error.message };
  const r2 = await db.from("submissions").upsert({
    class_name: className,
    teacher,
    note: note || null,
    updated_at: new Date().toISOString(),
  });
  if (r2.error) return { ok: false, message: "저장 중 오류가 발생했습니다: " + r2.error.message };

  return { ok: true, message: `${className}반 신청이 저장되었습니다. 언제든 다시 들어와 수정할 수 있어요.` };
}

export type LoginState = { error: string } | null;

export async function adminLogin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const pw = String(formData.get("password") ?? "");
  if (!checkPassword(pw)) return { error: "비밀번호가 틀렸습니다." };
  await setAdminCookie();
  redirect("/admin");
}

export async function adminLogout() {
  await clearAdminCookie();
  redirect("/admin");
}
