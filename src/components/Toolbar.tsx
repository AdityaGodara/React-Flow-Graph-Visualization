import { useReactFlow } from "reactflow"
import { useMindmapStore } from "../store/mindmapStore"

export default function Toolbar({
  onAddNode,
  onExpandAll,
  onCollapseAll,
  onDrillDown,
  onDrillUp
}: {
  onAddNode: () => void
  onExpandAll: () => void
  onCollapseAll: () => void
  onDrillDown: () => void
  onDrillUp: () => void
}) {
  const { fitView } = useReactFlow()
  const selectedNodeId = useMindmapStore(s => s.selectedNodeId)

  return (
    <div className="top-toolbar">
      <button onClick={onExpandAll}>Expand All</button>
      <button onClick={onCollapseAll}>Collapse All</button>

      <button disabled={!selectedNodeId} onClick={onDrillDown}>
        Drill Down
      </button>

      <button onClick={onDrillUp}>Drill Up</button>

      <button onClick={() => fitView()}>Fit View</button>

      <button disabled={!selectedNodeId} onClick={onAddNode}>
        + Add Node
      </button>

      <button className="primary">Full Documentation</button>
    </div>
  )
}
