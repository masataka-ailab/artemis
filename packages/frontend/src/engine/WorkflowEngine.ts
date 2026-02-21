import type { WorkflowDefinition, NodeExecutionResult } from '@artemis/shared';
import { topologicalSort } from './TopologicalSort';
import { NodeExecutor } from './NodeExecutor';

/**
 * ワークフローエンジン — WorkflowDefinitionを受け取り、トポロジカル順序で実行
 */
export class WorkflowEngine {
  private definition: WorkflowDefinition;
  private executor: NodeExecutor;

  constructor(definition: WorkflowDefinition) {
    this.definition = definition;
    this.executor = new NodeExecutor();
  }

  /**
   * ワークフロー全体を実行する
   * @returns 全ノードの実行結果配列
   */
  async execute(): Promise<NodeExecutionResult[]> {
    const { nodes, edges } = this.definition;

    // トポロジカルソートで実行順序を決定
    const sortedNodes = topologicalSort(nodes, edges);

    const results: NodeExecutionResult[] = [];

    // ソート順にノードを実行
    for (const node of sortedNodes) {
      // 前段ノードからの入力を収集
      const inputs = this.collectInputs(node.id);

      // ノードを実行
      const result = await this.executor.execute(node, inputs);
      results.push(result);
    }

    return results;
  }

  /**
   * 指定ノードへの入力データを前段ノードの出力から収集
   */
  private collectInputs(nodeId: string): Record<string, unknown> {
    const inputs: Record<string, unknown> = {};

    // このノードに接続されているエッジを検索
    const incomingEdges = this.definition.edges.filter((e) => e.target === nodeId);

    for (const edge of incomingEdges) {
      const sourceResult = this.executor.getResult(edge.source);
      if (sourceResult) {
        // 前段ノードの出力をマージ
        Object.assign(inputs, sourceResult);
      }
    }

    return inputs;
  }
}
