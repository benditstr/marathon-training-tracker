import { getRun } from "../../action";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "../../components/DeleteButton";

export default async function ItemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const run = await getRun(Number(id));

  if (!run) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
      <Link href="/items" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Zurück zur Übersicht
      </Link>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{run.date}</h1>
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
          {run.category}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-8 py-6 border-y border-gray-100">
        <div>
          <p className="text-gray-500 text-sm uppercase tracking-wider">Distanz</p>
          <p className="text-2xl font-semibold">{run.distanceKm} km</p>
        </div>
        <div>
          <p className="text-gray-500 text-sm uppercase tracking-wider">Dauer</p>
          <p className="text-2xl font-semibold">{run.durationMin} min</p>
        </div>
        <div>
          <p className="text-gray-500 text-sm uppercase tracking-wider">Pace</p>
          <p className="text-2xl font-semibold">{run.avgPaceMinPerKm} min/km</p>
        </div>
      </div>

      {run.comments.length > 0 && (
        <div className="mt-8">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">Kommentare</p>
          <ul className="space-y-2">
            {run.comments.map((c) => (
              <li key={c.id} className="bg-gray-50 p-3 rounded-lg text-gray-700 italic">
                "{c.text}"
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6">
        <DeleteButton id={run.id} />
      </div>
    </div>
  );
}
