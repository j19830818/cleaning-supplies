import "server-only";
import { getClasses, getItems, getRequests, getSubmissions } from "@/lib/data";

// 관리자 화면·엑셀 다운로드 공용 집계
export async function getSummary() {
  const [classes, items, requests, submissions] = await Promise.all([
    getClasses(),
    getItems(),
    getRequests(),
    getSubmissions(),
  ]);
  const qty = new Map<string, number>();
  for (const r of requests) qty.set(`${r.class_name}|${r.item_id}`, r.quantity);
  const get = (c: string, i: number) => qty.get(`${c}|${i}`) ?? 0;
  const subs = new Map(submissions.map((s) => [s.class_name, s]));
  const totals = items.map((it) =>
    classes.reduce((sum, c) => sum + (subs.has(c.name) ? get(c.name, it.id) : 0), 0),
  );
  return { classes, items, subs, get, totals };
}
