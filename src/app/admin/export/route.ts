import { isAdmin } from "@/lib/auth";
import { getSummary } from "@/lib/summary";

function cell(v: string | number) {
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET() {
  if (!(await isAdmin())) {
    return new Response("관리자 로그인이 필요합니다.", { status: 401 });
  }
  const { classes, items, subs, get, totals } = await getSummary();

  const header = [
    "학반",
    "담임",
    ...items.map((i) => `${i.name}(${i.unit})`),
    "요청 사항",
    "제출 시각",
  ];
  const rows = classes.map((c) => {
    const s = subs.get(c.name);
    return [
      c.name,
      s?.teacher ?? "미제출",
      ...items.map((i) => (s ? get(c.name, i.id) : "")),
      s?.note ?? "",
      s ? new Date(s.updated_at).toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }) : "",
    ];
  });
  const total = ["합계", "", ...totals, "", ""];

  // 엑셀에서 한글이 깨지지 않도록 BOM 추가
  const csv = "﻿" + [header, ...rows, total].map((r) => r.map(cell).join(",")).join("\r\n");
  const date = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="cleaning-supplies-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
