// ワークフロー共通型定義

export interface WorkflowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: Record<string, unknown>;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export interface WorkflowDefinition {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

// ノードタイプ定数
export const NODE_TYPES = {
  LLM: 'llm',
  TEXT_INPUT: 'textInput',
  TEXT_OUTPUT: 'textOutput',
  CONDITIONAL: 'conditional',
  TEMPLATE: 'template',
} as const;

export type NodeType = (typeof NODE_TYPES)[keyof typeof NODE_TYPES];

// ノード実行結果
export interface NodeExecutionResult {
  nodeId: string;
  output: Record<string, unknown>;
  error?: string;
}
