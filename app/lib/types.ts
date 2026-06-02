export type RunCategory = 'Kurzlauf' | 'Intervall' | 'Mittellauf' | 'Langlauf' | 'Sonstiges'

export type Run = {
    id: number
    date: string
    distanceKm: number
    durationMin: number
    avgPaceMinPerKm: number
    category: RunCategory
    notes?: string
}