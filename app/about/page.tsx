export default function AboutPage() {
    return ( 
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">Über GymLog</h1>
            <p className="text-gray-600">
                GymLog hilft dir, deine Läufe zu tracken und Fortschritte zu sehen.
            </p>
            <div className="mt-8 bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold mb-2">Tech Stack</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Next.js (App Router) mit Server Components</li>
                <li>TypeScript</li>
                <li>TailwindCSS</li>
            </ul>
            </div>

        </div>
    );
}