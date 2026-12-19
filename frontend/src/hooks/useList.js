import { useEffect, useState } from 'react'
import { api } from '../services/api'
// Loads a list from the backend. If the backend is off or the list is empty,
// the clearly-marked sample items are shown instead (each gets demo: true).
export default function useList(path, sample, normalize = (x) => x) {
  const [items, setItems] = useState(() => sample.map((s) => ({ ...s, demo: true })))
  useEffect(() => {
    let on = true
    api.get(path).then((r) => { const d = r.data?.data; if (on && Array.isArray(d) && d.length) setItems(d.map(normalize)) }).catch(() => {})
    return () => { on = false }
  }, [path])
  return items
}
