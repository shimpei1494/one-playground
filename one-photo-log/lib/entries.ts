/** 記録1件。写真は本体ではなくファイル名だけを持つ。 */
export type Entry = {
  id: string
  photo: string
  note: string
  createdAt: number
}

export function parseEntries(raw: string | null): Entry[] {
  if (!raw) return []
  try {
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value) ? value.filter(isEntry) : []
  } catch (error) {
    console.error('記録を読み込めませんでした', error)
    return []
  }
}

function isEntry(value: unknown): value is Entry {
  if (typeof value !== 'object' || value === null) return false
  const entry = value as Record<string, unknown>
  return (
    typeof entry.id === 'string' &&
    typeof entry.photo === 'string' &&
    typeof entry.note === 'string' &&
    typeof entry.createdAt === 'number'
  )
}

export function addEntry(entries: readonly Entry[], entry: Entry): Entry[] {
  return [entry, ...entries].sort((a, b) => b.createdAt - a.createdAt)
}

export function updateNote(entries: readonly Entry[], id: string, note: string): Entry[] {
  return entries.map((entry) => (entry.id === id ? { ...entry, note } : entry))
}

export function removeEntry(entries: readonly Entry[], id: string): Entry[] {
  return entries.filter((entry) => entry.id !== id)
}

const pad = (value: number) => String(value).padStart(2, '0')

export function formatDate(time: number): string {
  const date = new Date(time)
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${pad(date.getHours())}:${pad(date.getMinutes())}`
}
