import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

export type ClassRow = { name: string; grade: number; class_no: number };
export type Item = { id: number; name: string; unit: string };
export type Submission = {
  class_name: string;
  teacher: string | null;
  note: string | null;
  updated_at: string;
};
export type RequestRow = { class_name: string; item_id: number; quantity: number };

function check<T>(res: { data: T | null; error: { message: string } | null }): T {
  if (res.error) throw new Error(res.error.message);
  return res.data as T;
}

export async function getClasses(): Promise<ClassRow[]> {
  const db = createAdminClient();
  return check(
    await db.from("classes").select("name, grade, class_no").order("sort_order"),
  );
}

export async function getItems(): Promise<Item[]> {
  const db = createAdminClient();
  return check(
    await db
      .from("items")
      .select("id, name, unit")
      .eq("active", true)
      .order("sort_order"),
  );
}

export async function getSubmissions(): Promise<Submission[]> {
  const db = createAdminClient();
  return check(
    await db.from("submissions").select("class_name, teacher, note, updated_at"),
  );
}

export async function getRequests(className?: string): Promise<RequestRow[]> {
  const db = createAdminClient();
  let q = db.from("requests").select("class_name, item_id, quantity");
  if (className) q = q.eq("class_name", className);
  return check(await q);
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
