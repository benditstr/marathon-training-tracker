"use client";

import { useRouter } from "next/navigation";
import { deleteRun } from "../action";

export function DeleteButton({ id }: { id: number }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Wirklich löschen?")) return;
    await deleteRun(id);
    router.refresh();
  }

  return (
    <button onClick={handleDelete} className="text-red-500 text-sm hover:underline">
      Löschen
    </button>
  );
}
