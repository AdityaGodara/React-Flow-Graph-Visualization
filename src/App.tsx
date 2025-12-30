import ReactFlow, {
  Background,
  Controls,
  ReactFlowProvider
} from "reactflow"
import Toolbar from "./components/Toolbar"
import "reactflow/dist/style.css"
import data from "./data/mindmap.json"
import { buildGraph } from "./graph/buildGraph"
import MindmapNode from "./components/MindmapNode"
import Sidebar from "./components/Sidebar"
import "./styles/global.css"
import { useState, useEffect } from "react"
import { useNodesState, useEdgesState } from "reactflow"
import { useMindmapStore } from "./store/mindmapStore"

const nodeTypes = {
  mindmap: MindmapNode
}

export default function App() {
  const [tree, setTree] = useState(data)
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set())

  const selectedNodeId = useMindmapStore(s => s.selectedNodeId)


  useEffect(() => {
  const g = buildGraph(
    tree,
    addChildNode,
    toggleCollapse,
    collapsedIds,
    0,
    0
  )
  setNodes(g.nodes)
  setEdges(g.edges)
}, [tree, collapsedIds])



  const toggleCollapse = (id: string) => {
    setCollapsedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }


  const addNodeToSelected = () => {
    if (!selectedNodeId) return

    addChildNode(selectedNodeId)
  }
  const collapseAll = () => {
    const collect = (node: any, set: Set<string>) => {
      if (node.children?.length) set.add(node.id)
      node.children?.forEach((c: any) => collect(c, set))
    }

    const s = new Set<string>()
    collect(tree, s)
    setCollapsedIds(s)
  }

  const expandAll = () => {
    setCollapsedIds(new Set())
  }

  const drillDown = () => {
    if (!selectedNodeId) return

    const findNode = (node: any): any => {
      if (node.id === selectedNodeId) return node
      for (const c of node.children || []) {
        const found = findNode(c)
        if (found) return found
      }
    }

    const subTree = findNode(tree)
    if (subTree) setTree(subTree)
  }

  const drillUp = () => {
    setTree(data) // original JSON
  }



  const addChildNode = (parentId: string) => {
    const newNode = {
      id: crypto.randomUUID(),
      title: "New Node",
      summary: "",
      children: []
    }

    const addRecursively = (node: any): any => {
      if (node.id === parentId) {
        return {
          ...node,
          children: [...(node.children || []), newNode]
        }
      }
      return {
        ...node,
        children: node.children?.map(addRecursively)
      }
    }

    setTree(addRecursively(tree))
  }


  return (
    <div className="app-root">
  <ReactFlowProvider>

    {/* Top toolbar */}
    <div className="app-toolbar">
      <Toolbar
        onAddNode={addNodeToSelected}
        onExpandAll={expandAll}
        onCollapseAll={collapseAll}
        onDrillDown={drillDown}
        onDrillUp={drillUp}
      />
    </div>

    {/* Main content */}
    <div className="app-body">
      <div className="app-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>

      <div className="app-sidebar">
        <Sidebar nodes={nodes} />
      </div>
    </div>

  </ReactFlowProvider>
</div>

  )
}
