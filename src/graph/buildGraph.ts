import type { Node, Edge } from "reactflow"
import type { MindmapNode } from "./types"

const X_GAP = 300
const Y_GAP = 120

export function buildGraph(
  node: MindmapNode,
  onAddChild: (id: string) => void,
  onToggleCollapse: (id: string) => void,
  collapsedIds: Set<string>,
  x = 0,
  y = 0,
  parentId?: string,
  depth = 0
): { nodes: Node[]; edges: Edge[]; height: number } {
  const nodes: Node[] = []
  const edges: Edge[] = []

  const isCollapsed = collapsedIds.has(node.id)

  nodes.push({
    id: node.id,
    type: "mindmap",
    position: { x, y },
    data: {
      title: node.title,
      summary: node.summary,
      depth,
      isCollapsed,
      onAddChild,
      onToggleCollapse
    }
  })

  if (parentId) {
    edges.push({
      id: `${parentId}-${node.id}`,
      source: parentId,
      target: node.id,
      type: "smoothstep"
    })
  }

  if (isCollapsed || !node.children?.length) {
    return { nodes, edges, height: Y_GAP }
  }

  let totalHeight = 0
  const childResults = []

  for (const child of node.children) {
    const result = buildGraph(
      child,
      onAddChild,
      onToggleCollapse,
      collapsedIds,
      x + X_GAP,
      y + totalHeight,
      node.id,
      depth + 1
    )
    childResults.push(result)
    totalHeight += result.height
  }

  // Center children vertically around parent
  let offset = y - totalHeight / 2

  childResults.forEach(result => {
    result.nodes.forEach(n => {
      n.position.y += offset
      nodes.push(n)
    })
    edges.push(...result.edges)
    offset += result.height
  })

  return { nodes, edges, height: Math.max(totalHeight, Y_GAP) }
}
