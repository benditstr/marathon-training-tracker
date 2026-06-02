export default function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Willkommen beim GymLog! 🏃‍♂️</h1>
      <p className="text-xl text-gray-600 mb-8">
        Die einfache Art, deine Läufe zu tracken und deine Fortschritte zu sehen.
      </p>
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md mx-auto">
        <h2 className="text-lg font-semibold mb-2">Bereit loszulegen?</h2>
        <p className="text-gray-500 mb-4">Schau dir deine aktuellen Läufe an oder füge einen neuen hinzu.</p>
      </div>
    </div>
  );
}
