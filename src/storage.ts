import type { Item } from "./types"

export const STORAGE_KEY = "recurring-balance:items"

export function loadItems(): Item[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Item[]
  } catch {
    return []
  }
}

export function saveItems(items: Item[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function clearItems(): void {
  localStorage.removeItem(STORAGE_KEY)
}
