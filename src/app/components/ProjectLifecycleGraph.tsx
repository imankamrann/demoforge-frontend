import React, { useMemo } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  EdgeLabelRenderer,
  BaseEdge,
  getBezierPath
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Play, ChevronRight } from 'lucide-react';

const EventNode = ({ data }: { data: any }) => {
  return (
    <div className="flex flex-col items-center justify-center group">
      <div className="text-[13px] text-[#78716e] font-medium mb-2 whitespace-nowrap">
        {data.label}
      </div>
      <div 
        className={`w-12 h-12 rounded-full border-[3px] shadow-sm flex items-center justify-center transition-transform group-hover:scale-105 ${
          data.status === 'success' 
            ? 'bg-[#56bb83] border-[#439667]' 
            : 'bg-[#ee6974] border-[#d45660]'
        }`}
      >
        {/* Handles */}
        <Handle 
          type="target" 
          position={Position.Left} 
          className="!w-3 !h-3 !border-2 !border-[#999999] !bg-background !-left-4" 
        />
        <Handle 
          type="source" 
          position={Position.Right} 
          className="!w-3 !h-3 !border-2 !border-[#999999] !bg-background !-right-4" 
        />
      </div>
    </div>
  );
};

const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data
}: any) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={{ ...style, strokeWidth: 2, stroke: '#d4d4d4' }} />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
            }}
            className="nodrag nopan bg-background px-3 py-1 rounded-full border border-border text-[12px] text-muted-foreground font-medium shadow-sm"
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

const nodeTypes = {
  event: EventNode,
};

const edgeTypes = {
  custom: CustomEdge,
};

const initialNodes = [
  {
    id: '1',
    type: 'event',
    position: { x: 300, y: 150 },
    data: { label: 'spending 01b...', status: 'success' },
  },
  {
    id: '2',
    type: 'event',
    position: { x: 300, y: 350 },
    data: { label: 'spending 7a...', status: 'success' },
  },
  {
    id: '3',
    type: 'event',
    position: { x: 550, y: 350 },
    data: { label: 'rec 7a0b9', status: 'error' },
  },
];

const initialEdges = [
  { 
    id: 'e2-3', 
    source: '2', 
    target: '3',
    type: 'custom',
    data: { label: 'recorded' }
  },
];

export function ProjectLifecycleGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="flex flex-col gap-6 w-full h-full max-w-[1070px] mx-auto pb-8">
      <h2 className="text-[20px] text-foreground m-0 font-normal">Project Lifecycle</h2>
      
      {/* Graph Area */}
      <div className="w-full h-[520px] rounded-[16px] border border-border bg-card overflow-hidden relative">
        <div className="absolute top-4 left-5 z-10 text-[13px] text-muted-foreground font-medium">
          Lifecycle • 3 events
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 2 }}
          className="bg-[#fafafa] dark:bg-[#1a1a1a]"
        >
          <Background color="#ccc" gap={20} size={1} />
          <Controls 
            className="bg-card border-border fill-foreground shadow-sm !m-4" 
            showInteractive={false}
          />
          <MiniMap 
            nodeColor={(node: any) => {
              return node.data.status === 'success' ? '#56bb83' : '#ee6974';
            }}
            maskColor="rgba(0, 0, 0, 0.1)"
            className="!bg-card !border !border-border !rounded-lg !shadow-sm !m-4"
          />
        </ReactFlow>
      </div>
    </div>
  );
}
