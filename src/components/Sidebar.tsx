import { useMindmapStore } from "../store/mindmapStore"

export default function Sidebar({ nodes }: any) {
  const selectedId = useMindmapStore(s => s.selectedNodeId)
  const node = nodes.find((n: any) => n.id === selectedId)

  if (!node) return null

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>{node.data.title}</h2>
        <span className="sidebar-badge">
          Level {node.data.depth}
        </span>
      </div>

      <div className="sidebar-section">
        <h4>Summary</h4>
        <p>
          {node.data.summary || "No summary available for this node."}
        </p>
      </div>

      <div className="sidebar-section">
        <h4>Actions</h4>
        <button onClick={() => node.data.onAddChild(node.id)}>
          + Add Child Node
        </button>
        <button onClick={() => node.data.onToggleCollapse(node.id)}>
          {node.data.isCollapsed ? "Expand" : "Collapse"}
        </button>
      </div>
    </aside>
  )
}
