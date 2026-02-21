export interface WorkflowNode {
    id: string;
    type: string;
    position: {
        x: number;
        y: number;
    };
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
export declare const NODE_TYPES: {
    readonly LLM: "llm";
    readonly TEXT_INPUT: "textInput";
    readonly TEXT_OUTPUT: "textOutput";
    readonly CONDITIONAL: "conditional";
    readonly TEMPLATE: "template";
};
export type NodeType = (typeof NODE_TYPES)[keyof typeof NODE_TYPES];
export interface NodeExecutionResult {
    nodeId: string;
    output: Record<string, unknown>;
    error?: string;
}
//# sourceMappingURL=workflow-types.d.ts.map