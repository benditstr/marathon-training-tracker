import Link from "next/link";
import { Run } from "../lib/types";
import { DeleteButton } from "./DeleteButton";

const categoryColors = {
    Kurzlauf: "bg-green-100 text-green-800",
    Mittellauf: "bg-yellow-100 text-yellow-800",
    Langlauf: "bg-red-100 text-red-800",
    Intervall: "bg-purple-100 text-purple-800",
    Sonstiges: "bg-gray-100 text-gray-800",
};

export function ItemCard({ run }: { run: Run }) {
    return (
        <div className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
                <span className="text-sm text-gray-500">{run.date}</span>
                <span
                    className={`text-xs px-2 py-0.5 rounded-full ${categoryColors[run.category]
                        }`}
                >
                    {run.category}
                </span>
            </div>

            <div className="mb-4">
                <p className="text-2xl font-bold">{run.distanceKm} km</p>
                <p className="text-gray-600 text-sm">{run.avgPaceMinPerKm} min/km</p>
            </div>

            <div className="flex justify-between items-center mt-4 pt-2 border-t">
                <Link
                    href={`/items/${run.id}`}
                    className="text-blue-600 text-sm hover:underline"
                >
                    Details →
                </Link>
                <DeleteButton id={run.id} />
            </div>
        </div>
    );
}
