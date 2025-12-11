import create from 'zustand'
import { persist } from 'zustand/middleware'
import { RequestEntity } from './types'

interface RequestState {
  requests: RequestEntity[]
  addRequest: (r: RequestEntity) => void
  updateRequest: (id: string, patch: Partial<RequestEntity>) => void
  deleteRequest: (id: string) => void
  getById: (id: string) => RequestEntity | undefined
}

export const useRequestStore = create<RequestState>()(
  persist(
    (set, get) => ({
      requests: [],
      addRequest: (r) => set((s) => ({ requests: [r, ...s.requests] })),
      updateRequest: (id, patch) =>
        set((s) => ({
          requests: s.requests.map((req) => (req.id === id ? { ...req, ...patch } : req)),
        })),
      deleteRequest: (id) => set((s) => ({ requests: s.requests.filter((r) => r.id !== id) })),
      getById: (id) => get().requests.find((r) => r.id === id),
    }),
    { name: 'requests-storage-v1' }
  )
)
