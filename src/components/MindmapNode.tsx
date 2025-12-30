import { Handle, Position } from "reactflow"
import { useMindmapStore } from "../store/mindmapStore"

export default function MindmapNode({ id, data }: any) {
  const selectedNodeId = useMindmapStore(s => s.selectedNodeId)
  const hoveredNodeId = useMindmapStore(s => s.hoveredNodeId)
  const setSelected = useMindmapStore(s => s.setSelectedNodeId)
  const setHovered = useMindmapStore(s => s.setHoveredNodeId)

  const isSelected = selectedNodeId === id
  const isHovered = hoveredNodeId === id

  return (
    <div
      className={`node ${isSelected ? "node-selected" : ""}`}
      onClick={() => setSelected(id)}
      onMouseEnter={() => setHovered(id)}
      onMouseLeave={() => setHovered(null)}
    >
      <div className="node-title">{data.title}</div>

      {isHovered && (
        <button
          className="node-collapse"
          onClick={(e) => {
            e.stopPropagation()
            data.onToggleCollapse(id)
          }}
        >
          {data.isCollapsed ? "+" : "–"}
        </button>
      )}


      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  )
}
