import Link from "next/link";
import { Suspense } from "react";
import { formatTime, getClasses, getSubmissions } from "@/lib/data";

async function ClassGrid() {
  const [classes, submissions] = await Promise.all([getClasses(), getSubmissions()]);
  const done = new Map(submissions.map((s) => [s.class_name, s]));
  const grades = [...new Set(classes.map((c) => c.grade))];

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        제출 현황: <b className="text-emerald-600">{done.size}</b> / {classes.length}반
      </p>
      {grades.map((g) => (
        <section key={g}>
          <h2 className="mb-2 font-semibold">{g}학년</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {classes
              .filter((c) => c.grade === g)
              .map((c) => {
                const s = done.get(c.name);
                return (
                  <Link
                    key={c.name}
                    href={`/class/${c.name}`}
                    className={`rounded-lg border p-3 transition hover:shadow ${
                      s
                        ? "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950"
                        : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                    }`}
                  >
                    <div className="text-lg font-bold">{c.name}반</div>
                    <div className="text-xs text-zinc-500">
                      {s ? `✅ 제출 ${formatTime(s.updated_at)}` : "미제출"}
                    </div>
                  </Link>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl p-4 sm:p-8">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">🧹 학급 청소도구 수요조사</h1>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">
            우리 반을 눌러 필요한 청소도구 수량을 입력해 주세요.
          </p>
        </div>
        <Link href="/admin" className="shrink-0 text-sm text-zinc-500 underline">
          관리자
        </Link>
      </header>
      <Suspense fallback={<p className="text-zinc-500">불러오는 중…</p>}>
        <ClassGrid />
      </Suspense>
    </main>
  );
}
