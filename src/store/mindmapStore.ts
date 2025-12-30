import { create } from "zustand"

type State = {
  selectedNodeId: string | null
  hoveredNodeId: string | null
  setSelectedNodeId: (id: string | null) => void
  setHoveredNodeId: (id: string | null) => void
}

export const useMindmapStore = create<State>(set => ({
  selectedNodeId: null,
  hoveredNodeId: null,
  setSelectedNodeId: id => set({ selectedNodeId: id }),
  setHoveredNodeId: id => set({ hoveredNodeId: id })
}))
