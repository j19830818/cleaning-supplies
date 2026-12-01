"use client";

import { useActionState } from "react";
import { saveClassRequest, type SaveState } from "@/app/actions";
import type { Item } from "@/lib/data";

export default function ClassForm(props: {
  className: string;
  items: Item[];
  quantities: Record<number, number>;
  teacher: string;
  note: string;
}) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveClassRequest, null);

  return (
    <form action={action} className="flex flex-col gap-5">
      <input type="hidden" name="class_name" value={props.className} />

      <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
        <table className="w-full">
          <thead className="bg-zinc-100 text-left text-sm dark:bg-zinc-900">
            <tr>
              <th className="p-3">청소도구</th>
              <th className="w-40 p-3">필요 수량</th>
            </tr>
          </thead>
          <tbody>
            {props.items.map((item) => (
              <tr key={item.id} className="border-t border-zinc-200 dark:border-zinc-800">
                <td className="p-3">
                  <label htmlFor={`item_${item.id}`}>{item.name}</label>
                </td>
                <td className="p-2">
                  <div className="flex items-center gap-2">
                    <input
                      id={`item_${item.id}`}
                      name={`item_${item.id}`}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={999}
                      defaultValue={props.quantities[item.id] ?? 0}
                      className="w-20 rounded border border-zinc-300 bg-white px-2 py-1 text-right dark:border-zinc-700 dark:bg-zinc-950"
                    />
                    <span className="text-sm text-zinc-500">{item.unit}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">담임 선생님 이름 *</span>
        <input
          name="teacher"
          required
          maxLength={30}
          defaultValue={props.teacher}
          className="rounded border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">기타 요청 사항 (선택)</span>
        <textarea
          name="note"
          rows={3}
          maxLength={500}
          defaultValue={props.note}
          placeholder="목록에 없는 도구나 전달할 내용을 적어 주세요."
          className="rounded border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
      >
        {pending ? "저장 중…" : "저장하기"}
      </button>

      {state && (
        <p
          role="status"
          className={`rounded-lg p-3 text-sm ${
            state.ok
              ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
              : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
