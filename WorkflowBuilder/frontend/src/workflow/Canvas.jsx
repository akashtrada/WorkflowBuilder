import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from '../store';
import { shallow } from 'zustand/shallow';
import 'reactflow/dist/style.css';
import { BuilderNodes } from '../builder/Builder';
import { NodeManifest } from '../utils/NodeManifest';
import { CustomEdge } from '../nucleus/atom/CustomEdge';

const edgeTypes = {
  custom: CustomEdge,
};


// Way 1: Simple Direct Render

// import { Input } from '../nodes/Input';
// import { LLM } from '../nodes/LLM';
// import { Output } from '../nodes/Output';
// import { Text } from '../nodes/Text';
// import { Schedule } from '../nodes/Schedule';
// import { Condition } from '../nodes/Condition';
// import { ApiRequest } from '../nodes/ApiRequest';
// import { Transform } from '../nodes/Transform';
// import { Logger } from '../nodes/Logger';
// import { Notification } from '../nodes/Notification';
// const nodeTypes = {
//   customInput: Input,
//   llm: LLM,
//   customOutput: Output,
//   text: Text,
//   schedule: Schedule,
//   condition: Condition,
//   apiRequest: ApiRequest,
//   transform: Transform,
//   logger: Logger,
//   notification: Notification,
// };

// Way 2: Builder Pattern (Config-Driven)
const nodeTypes = BuilderNodes(NodeManifest);

const gridSize = 20;
const proOptions = { hideAttribution: true };

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  viewport: state.viewport,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  setViewport: state.setViewport,
});

export const Canvas = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      viewport,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect,
      setViewport
    } = useStore(selector, shallow);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();

          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;

            if (typeof type === 'undefined' || !type) {
              return;
            }

            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };

            addNode(newNode);
          }
        },
        [reactFlowInstance]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onMoveEnd = useCallback((event, newViewport) => {
        setViewport(newViewport);
    }, [setViewport]);

    return (
        <>
        <div ref={reactFlowWrapper} style={{width: '100wv', height: '70vh'}}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                onMoveEnd={onMoveEnd}
                defaultViewport={viewport}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
            >
                <Background color="#aaa" gap={gridSize} />
                <Controls />
                <MiniMap />
            </ReactFlow>
        </div>
        </>
    )
}
