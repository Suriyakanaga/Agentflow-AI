import "@xyflow/react/dist/style.css";
import { Background, Controls, ReactFlow } from "@xyflow/react";

export default function WorkflowCanvas({ nodes = [], edges = [] }) {
  return (
    <div className="h-[560px] overflow-hidden rounded border border-slate-200 bg-white">
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
