import { useCallback } from "react"
import { useSearchParams } from "react-router-dom"

/**
 * Syncs a key/value pair to the URL search params.
 * Reading returns the current value (or a default).
 * Writing updates the URL without a full navigation.
 */
export function useUrlState<T extends string>(
  key: string,
  defaultValue: T
): [T, (value: T, extraResets?: string[]) => void] {
  const [params, setParams] = useSearchParams()

  const value = (params.get(key) as T) ?? defaultValue

  // NOTE: we intentionally omit `defaultValue` from deps — it should be a
  // stable constant at call-site (a string literal). Using a ref avoids
  // stale-closure bugs without needing extra deps.
  const setValue = useCallback(
    (next: T, extraResets: string[] = []) => {
      setParams(
        (prev) => {
          const updated = new URLSearchParams(prev)
          // Delete default value to keep URL clean
          if (next === defaultValue) {
            updated.delete(key)
          } else {
            updated.set(key, next)
          }
          // Reset any extra keys (e.g. "page") in the same transaction
          extraResets.forEach((k) => updated.delete(k))
          return updated
        },
        { replace: true }
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, setParams]
  )

  return [value, setValue]
}

/** Syncs a numeric page param to the URL */
export function useUrlPage(key = "page"): [number, (p: number) => void] {
  const [params, setParams] = useSearchParams()
  const page = Math.max(1, parseInt(params.get(key) ?? "1", 10) || 1)

  const setPage = useCallback(
    (next: number) => {
      setParams(
        (prev) => {
          const updated = new URLSearchParams(prev)
          if (next <= 1) updated.delete(key)
          else updated.set(key, String(next))
          return updated
        },
        { replace: true }
      )
    },
    [key, setParams]
  )

  return [page, setPage]
}

/** Syncs a search string to the URL, resets page automatically */
export function useUrlSearch(key = "q", pageKey = "page"): [string, (s: string) => void] {
  const [params, setParams] = useSearchParams()
  const value = params.get(key) ?? ""

  const setValue = useCallback(
    (next: string) => {
      setParams(
        (prev) => {
          const updated = new URLSearchParams(prev)
          if (!next) updated.delete(key)
          else updated.set(key, next)
          updated.delete(pageKey)
          return updated
        },
        { replace: true }
      )
    },
    [key, pageKey, setParams]
  )

  return [value, setValue]
}

/** Syncs a modal/drawer open state + its entity ID to the URL */
export function useUrlModal(
  key: string
): [string | null, (id: string | null) => void] {
  const [params, setParams] = useSearchParams()
  const id = params.get(key)

  const setId = useCallback(
    (next: string | null) => {
      setParams(
        (prev) => {
          const updated = new URLSearchParams(prev)
          if (!next) updated.delete(key)
          else updated.set(key, next)
          return updated
        },
        { replace: true }
      )
    },
    [key, setParams]
  )

  return [id, setId]
}
