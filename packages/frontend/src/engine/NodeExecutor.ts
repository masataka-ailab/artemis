import { NODE_TYPES, type WorkflowNode, type NodeExecutionResult } from '@artemis/shared';
import { apiClient } from '@/lib/api-client';

/**
 * ノードエグゼキューター — 各ノードタイプに応じた実行処理
 */
export class NodeExecutor {
  private results: Map<string, Record<string, unknown>>;

  constructor() {
    this.results = new Map();
  }

  /**
   * 単一ノードを実行する
   * @param node 実行対象のノード
   * @param inputs 前段ノードからの入力データ
   * @returns ノード実行結果
   */
  async execute(
    node: WorkflowNode,
    inputs: Record<string, unknown>,
  ): Promise<NodeExecutionResult> {
    try {
      let output: Record<string, unknown>;

      switch (node.type) {
        case NODE_TYPES.LLM:
          output = await this.executeLLM(node, inputs);
          break;
        case NODE_TYPES.TEXT_INPUT:
          output = this.executeTextInput(node);
          break;
        case NODE_TYPES.TEXT_OUTPUT:
          output = this.executeTextOutput(inputs);
          break;
        case NODE_TYPES.CONDITIONAL:
          output = this.executeConditional(node, inputs);
          break;
        case NODE_TYPES.TEMPLATE:
          output = this.executeTemplate(node, inputs);
          break;
        default:
          output = { text: '' };
      }

      this.results.set(node.id, output);
      return { nodeId: node.id, output };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '不明なエラー';
      return { nodeId: node.id, output: {}, error: errorMessage };
    }
  }

  /**
   * ノードIDから実行結果を取得
   */
  getResult(nodeId: string): Record<string, unknown> | undefined {
    return this.results.get(nodeId);
  }

  // LLMノード — バックエンドAPIを呼び出してLLM処理を実行
  private async executeLLM(
    node: WorkflowNode,
    inputs: Record<string, unknown>,
  ): Promise<Record<string, unknown>> {
    const response = await apiClient.executeTemplate({
      templateId: node.id,
      inputs: { text: String(inputs.text || '') },
    });
    return { text: response.outputs.text || '' };
  }

  // テキスト入力ノード — ノードデータからテキストを取得
  private executeTextInput(node: WorkflowNode): Record<string, unknown> {
    return { text: String(node.data.text || '') };
  }

  // テキスト出力ノード — 入力をそのまま出力として渡す
  private executeTextOutput(inputs: Record<string, unknown>): Record<string, unknown> {
    return { text: String(inputs.text || '') };
  }

  // 条件分岐ノード — 条件式を評価して分岐先を決定
  private executeConditional(
    node: WorkflowNode,
    inputs: Record<string, unknown>,
  ): Record<string, unknown> {
    const condition = String(node.data.condition || '');
    const text = String(inputs.text || '');

    // 安全な条件評価（単純な文字列含有チェック）
    let result = false;
    if (condition.includes('includes')) {
      const match = condition.match(/includes\(['"](.+?)['"]\)/);
      if (match) {
        result = text.includes(match[1]);
      }
    }

    return { result, branch: result ? 'true' : 'false', text };
  }

  // テンプレートノード — テンプレート文字列の変数を置換
  private executeTemplate(
    node: WorkflowNode,
    inputs: Record<string, unknown>,
  ): Record<string, unknown> {
    let template = String(node.data.template || '');

    // {{key}} 形式の変数を入力値で置換
    for (const [key, value] of Object.entries(inputs)) {
      template = template.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), String(value));
    }

    return { text: template };
  }
}
