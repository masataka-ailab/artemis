'use client';

import { useCallback, useState } from 'react';
import ReactFlow, {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  type Connection,
  type EdgeChange,
  type Node,
  type Edge,
  type NodeChange,
} from 'reactflow';
import 'reactflow/dist/style.css';
import type { WorkflowNode, WorkflowEdge, WorkflowDefinition } from '@artemis/shared';
import { NodePalette } from './NodePalette';
import { PropertyPanel } from './PropertyPanel';
import { Toolbar } from './Toolbar';
import { nodeTypes } from '@/components/nodes/nodeDefinitions';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

// ワークフローキャンバス — React Flowベースのメインエディタ
export function WorkflowCanvas() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  // ノード変更ハンドラ
  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [],
  );

  // エッジ変更ハンドラ
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [],
  );

  // 接続ハンドラ
  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [],
  );

  // ノード選択ハンドラ
  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode({
      id: node.id,
      type: node.type || 'default',
      position: node.position,
      data: node.data,
    });
  }, []);

  // 現在のワークフロー定義を取得
  const getWorkflowDefinition = useCallback((): WorkflowDefinition => {
    const workflowNodes: WorkflowNode[] = nodes.map((n) => ({
      id: n.id,
      type: n.type || 'default',
      position: n.position,
      data: n.data,
    }));
    const workflowEdges: WorkflowEdge[] = edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
    }));
    return { nodes: workflowNodes, edges: workflowEdges };
  }, [nodes, edges]);

  // 保存ハンドラ
  const handleSave = useCallback(() => {
    const definition = getWorkflowDefinition();
    localStorage.setItem('artemis-workflow', JSON.stringify(definition));
  }, [getWorkflowDefinition]);

  // 読み込みハンドラ
  const handleLoad = useCallback(() => {
    const saved = localStorage.getItem('artemis-workflow');
    if (saved) {
      const definition: WorkflowDefinition = JSON.parse(saved);
      setNodes(
        definition.nodes.map((n) => ({
          id: n.id,
          type: n.type,
          position: n.position,
          data: n.data,
        })),
      );
      setEdges(
        definition.edges.map((e) => ({
          id: e.id,
          source: e.source,
          target: e.target,
        })),
      );
    }
  }, []);

  // 実行ハンドラ — バックエンドAPIを呼び出してワークフローを実行
  const handleRun = useCallback(async () => {
    if (isRunning || nodes.length === 0) return;
    setIsRunning(true);

    // 全ノードをrunning状態に設定
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: { ...n.data, _status: 'running', output: n.type === 'textOutput' ? '' : n.data.output },
      })),
    );

    try {
      const definition = getWorkflowDefinition();
      const response = await fetch(`${API_URL}/api/workflow/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nodes: definition.nodes,
          edges: definition.edges,
          inputs: {},
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const results: Record<string, Record<string, unknown>> = data.results;

      // 結果をノードに反映
      setNodes((nds) =>
        nds.map((n) => {
          const result = results[n.id];
          if (result) {
            return {
              ...n,
              data: {
                ...n.data,
                _status: 'complete',
                output: (result.text as string) || '',
              },
            };
          }
          return { ...n, data: { ...n.data, _status: 'complete' } };
        }),
      );
    } catch (error) {
      console.error('ワークフロー実行エラー:', error);
      // エラー状態に設定
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          data: { ...n.data, _status: 'error' },
        })),
      );
    } finally {
      setIsRunning(false);
    }
  }, [isRunning, nodes.length, getWorkflowDefinition]);

  // ドラッグ＆ドロップでノード追加
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const position = {
        x: event.clientX - 250,
        y: event.clientY - 50,
      };

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { label: type },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [],
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div className="flex h-full w-full">
      {/* ノードパレット（左サイドバー） */}
      <NodePalette />

      {/* メインキャンバス */}
      <div className="flex flex-1 flex-col">
        <Toolbar onSave={handleSave} onLoad={handleLoad} onRun={handleRun} isRunning={isRunning} />
        <div className="flex-1" data-testid="workflow-canvas">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
          >
            <Background />
            <Controls />
          </ReactFlow>
        </div>
      </div>

      {/* プロパティパネル（右サイドバー） */}
      <PropertyPanel selectedNode={selectedNode} />
    </div>
  );
}
