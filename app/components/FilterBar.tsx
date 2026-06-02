"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { RunCategory } from "../lib/types";

const categories: (RunCategory | "Alle")[] = [
    "Alle",
    "Kurzlauf",
    "Mittellauf",
    "Langlauf",
    "Intervall",
    "Sonstiges",
];

export function FilterBar() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const activeCategory = searchParams.get("category") || "Alle";

    function handleFilter(category: string) {
        const params = new URLSearchParams(window.location.search);
        if (category === "Alle") {
            params.delete("category");
        } else {
            params.set("category", category);
        }
        router.push(`/items?${params.toString()}`);
    }

    return (
        <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => handleFilter(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat
                            ? "bg-blue-600 text-white"
                            : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                        }`}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}
