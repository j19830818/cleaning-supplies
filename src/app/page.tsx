export default function Home() {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 p-6">
      <h1 className="text-3xl font-bold">학급 청소도구 수요조사</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        20개 학반의 필요한 청소 도구를 조사하고 수집합니다.
      </p>
      <p className="text-sm">
        Supabase 연결 설정: {configured ? "✅ 완료" : "⚠️ 환경변수 필요"}
      </p>
    </main>
  );
}
