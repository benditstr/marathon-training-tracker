import { getRuns } from "../action";
import { ItemCard } from "../components/ItemCard";
import { FilterBar } from "../components/FilterBar";
import Link from "next/link";

export default async function ItemsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  let runs = await getRuns();

  if (category && category !== "Alle") {
    runs = runs.filter((r) => r.category === category);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Meine Läufe</h1>
        <Link
          href="/items/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          + Neuer Lauf
        </Link>
      </div>

      <FilterBar />

      {runs.length === 0 ? (
        <p className="text-gray-500 italic pb-10">Keine Läufe in dieser Kategorie gefunden.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
          {runs.map((run) => (
            <ItemCard key={run.id} run={run} />
          ))}
        </div>
      )}
    </div>
  );
}
