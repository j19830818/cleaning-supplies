import Link from "next/link";
import { Suspense } from "react";
import { isAdmin } from "@/lib/auth";
import { formatTime } from "@/lib/data";
import { getSummary } from "@/lib/summary";
import { adminLogout } from "@/app/actions";
import LoginForm from "./LoginForm";

async function Dashboard() {
  if (!(await isAdmin())) return <LoginForm />;
  const { classes, items, subs, get, totals } = await getSummary();
  const missing = classes.filter((c) => !subs.has(c.name));

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="/admin/export"
          className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700"
        >
          📥 엑셀(CSV) 다운로드
        </a>
        <form action={adminLogout}>
          <button className="rounded-lg border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-700">
            로그아웃
          </button>
        </form>
      </div>

      <section>
        <h2 className="mb-2 text-lg font-semibold">
          제출 현황 {subs.size} / {classes.length}반
        </h2>
        {missing.length > 0 ? (
          <p className="text-sm">
            <span className="text-red-600">미제출:</span>{" "}
            {missing.map((c) => c.name).join(", ")}
          </p>
        ) : (
          <p className="text-sm text-emerald-600">모든 반이 제출했습니다 🎉</p>
        )}
      </section>

      <section>
        <h2 className="mb-2 text-lg font-semibold">청소도구별 합계 (제출한 반 기준)</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {items.map((it, i) => (
            <div key={it.id} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="text-sm text-zinc-500">{it.name}</div>
              <div className="text-xl font-bold">
                {totals[i]} <span className="text-sm font-normal">{it.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-lg font-semibold">학반별 상세</h2>
        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full whitespace-nowrap text-sm">
            <thead className="bg-zinc-100 dark:bg-zinc-900">
              <tr>
                <th className="sticky left-0 bg-zinc-100 p-2 text-left dark:bg-zinc-900">학반</th>
                <th className="p-2 text-left">담임</th>
                {items.map((it) => (
                  <th key={it.id} className="p-2 text-right">
                    {it.name}
                  </th>
                ))}
                <th className="p-2 text-left">요청 사항</th>
                <th className="p-2 text-left">제출 시각</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((c) => {
                const s = subs.get(c.name);
                return (
                  <tr key={c.name} className="border-t border-zinc-200 dark:border-zinc-800">
                    <td className="sticky left-0 bg-white p-2 font-medium dark:bg-black">
                      <Link href={`/class/${c.name}`} className="underline">
                        {c.name}
                      </Link>
                    </td>
                    <td className="p-2">
                      {s?.teacher ?? <span className="text-red-500">미제출</span>}
                    </td>
                    {items.map((it) => (
                      <td key={it.id} className="p-2 text-right">
                        {s ? get(c.name, it.id) : "-"}
                      </td>
                    ))}
                    <td className="max-w-xs truncate p-2" title={s?.note ?? ""}>
                      {s?.note ?? ""}
                    </td>
                    <td className="p-2">{s ? formatTime(s.updated_at) : ""}</td>
                  </tr>
                );
              })}
              <tr className="border-t-2 border-zinc-400 bg-zinc-50 font-bold dark:bg-zinc-900">
                <td className="sticky left-0 bg-zinc-50 p-2 dark:bg-zinc-900">합계</td>
                <td className="p-2"></td>
                {totals.map((t, i) => (
                  <td key={items[i].id} className="p-2 text-right">
                    {t}
                  </td>
                ))}
                <td className="p-2"></td>
                <td className="p-2"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default function AdminPage() {
  return (
    <main className="mx-auto w-full max-w-6xl p-4 sm:p-8">
      <Link href="/" className="text-sm text-zinc-500 underline">
        ← 전체 학반
      </Link>
      <h1 className="mt-4 mb-6 text-2xl font-bold">관리자 · 수요조사 현황</h1>
      <Suspense fallback={<p className="text-zinc-500">불러오는 중…</p>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}
