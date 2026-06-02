import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="bg-gray-100 antialiased min-h-screen">
        <header className="bg-blue-600 text-white p-4 shadow-md">
          <nav className="max-w-4xl mx-auto flex gap-6 items-center">
            <h1 className="text-xl font-bold">GymLog</h1>
            <div className="flex gap-4">
              <Link href="/" className="hover:underline font-medium">Startseite</Link>
              <Link href="/about" className="hover:underline font-medium">Über uns</Link>
              <Link href="/items" className="hover:underline font-medium">Meine Läufe</Link>
            </div>
          </nav>
        </header>
        <main className="p-8">{children}</main>
      </body>
    </html>
  )
}
