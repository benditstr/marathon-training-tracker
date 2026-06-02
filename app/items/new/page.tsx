import { AddRunForm } from "../../components/AddRunForm";
import Link from "next/link";

export default function NewRunPage() {
    return (
        <div className="space-y-6">
            <Link href="/items" className="text-blue-600 hover:underline">
                ← Abbrechen
            </Link>
            <AddRunForm />
        </div>
    );
}
