import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { totalSections } from '../data/chapters'

const useProgress = create(
  persist(
    (set, get) => ({
      visited: [],

      markVisited: (id) => {
        const { visited } = get()
        if (!visited.includes(id)) {
          set({ visited: [...visited, id] })
        }
      },

      isVisited: (id) => {
        return get().visited.includes(id)
      },

      get totalVisited() {
        return get().visited.length
      },

      total: totalSections,
    }),
    {
      name: 'ux-principles-progress',
    }
  )
)

export default useProgress
