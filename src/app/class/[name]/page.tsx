import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatTime, getClasses, getItems, getRequests, getSubmissions } from "@/lib/data";
import ClassForm from "./ClassForm";

async function ClassContent({ params }: { params: Promise<{ name: string }> }) {
  const name = decodeURIComponent((await params).name);
  const [classes, items, requests, submissions] = await Promise.all([
    getClasses(),
    getItems(),
    getRequests(name),
    getSubmissions(),
  ]);
  if (!classes.some((c) => c.name === name)) notFound();

  const qty = Object.fromEntries(requests.map((r) => [r.item_id, r.quantity]));
  const sub = submissions.find((s) => s.class_name === name);

  return (
    <>
      <h1 className="text-2xl font-bold">{name}반 청소도구 신청</h1>
      <p className="mt-1 mb-6 text-sm text-zinc-500">
        {sub
          ? `마지막 저장: ${formatTime(sub.updated_at)} (${sub.teacher ?? ""})`
          : "아직 제출하지 않았습니다."}
      </p>
      <ClassForm
        className={name}
        items={items}
        quantities={qty}
        teacher={sub?.teacher ?? ""}
        note={sub?.note ?? ""}
      />
    </>
  );
}

export default function ClassPage(props: PageProps<"/class/[name]">) {
  return (
    <main className="mx-auto w-full max-w-2xl p-4 sm:p-8">
      <Link href="/" className="text-sm text-zinc-500 underline">
        ← 전체 학반
      </Link>
      <div className="mt-4">
        <Suspense fallback={<p className="text-zinc-500">불러오는 중…</p>}>
          <ClassContent params={props.params} />
        </Suspense>
      </div>
    </main>
  );
}
