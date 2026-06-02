"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RunCategory } from "../lib/types";
import { createRun } from "../action";

const categories: RunCategory[] = ["Kurzlauf", "Mittellauf", "Langlauf", "Intervall", "Sonstiges"];

export function AddRunForm() {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [distanceKm, setDistanceKm] = useState("");
  const [durationMin, setDurationMin] = useState("");
  const [category, setCategory] = useState<RunCategory>("Kurzlauf");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!date || !distanceKm || !durationMin) return;

    setLoading(true);
    const distance = Number(distanceKm);
    const duration = Number(durationMin);

    await createRun({
      date,
      distanceKm: distance,
      durationMin: duration,
      avgPaceMinPerKm: duration / distance,
      category,
    });

    router.push("/items");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg space-y-4 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Neuen Lauf eintragen</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700">Datum</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)}
          className="mt-1 w-full border rounded-md px-3 py-2" required />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Distanz (km)</label>
        <input type="number" step="0.1" value={distanceKm} onChange={e => setDistanceKm(e.target.value)}
          className="mt-1 w-full border rounded-md px-3 py-2" required />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Dauer (min)</label>
        <input type="number" value={durationMin} onChange={e => setDurationMin(e.target.value)}
          className="mt-1 w-full border rounded-md px-3 py-2" required />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Kategorie</label>
        <select value={category} onChange={e => setCategory(e.target.value as RunCategory)}
          className="mt-1 w-full border rounded-md px-3 py-2">
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <button type="submit" disabled={loading}
        className="w-full bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700 disabled:bg-gray-400 transition-colors">
        {loading ? "Wird gespeichert..." : "Lauf speichern"}
      </button>
    </form>
  );
}
