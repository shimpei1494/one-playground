import { useSyncExternalStore } from 'react'
import { One } from 'one'
import { addEntry, parseEntries, removeEntry, updateNote, type Entry } from './entries'
import { deletePhoto, savePhoto } from './photoFiles'

const STORAGE_KEY = 'entries'

let entries: readonly Entry[] | undefined
const listeners = new Set<() => void>()

function getEntries(): readonly Entry[] {
  entries ??= parseEntries(One.Storage.getItem(STORAGE_KEY))
  return entries
}

function commit(next: readonly Entry[]) {
  One.Storage.setItem(STORAGE_KEY, JSON.stringify(next))
  entries = next
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const EMPTY: readonly Entry[] = []

export function useEntries(): readonly Entry[] {
  return useSyncExternalStore(subscribe, getEntries, () => EMPTY)
}

/** 写真をアプリの保存領域に入れてから、記録を追加する。 */
export async function createEntry(photoUri: string, note: string): Promise<void> {
  const createdAt = Date.now()
  const id = `${createdAt}-${Math.random().toString(36).slice(2, 8)}`
  const photo = await savePhoto(id, photoUri)
  commit(addEntry(getEntries(), { id, photo, note, createdAt }))
}

export function editNote(id: string, note: string): void {
  commit(updateNote(getEntries(), id, note))
}

export async function deleteEntry(entry: Entry): Promise<void> {
  commit(removeEntry(getEntries(), entry.id))
  await deletePhoto(entry.photo)
}
