import { describe, it, expect, vi } from 'vitest';
import { WorkflowEngine } from '../../engine/WorkflowEngine';
import { NODE_TYPES, type WorkflowDefinition } from '@artemis/shared';

// api-clientのモック
vi.mock('@/lib/api-client', () => ({
  apiClient: {
    executeTemplate: vi.fn().mockResolvedValue({
      outputs: { text: 'LLM応答テスト' },
      tokensUsed: 100,
      costEstimate: 0.01,
      executionId: 'test-exec-id',
    }),
  },
}));

describe('WorkflowEngine', () => {
  it('テキスト入力 → テキスト出力のシンプルなワークフローを実行する', async () => {
    const definition: WorkflowDefinition = {
      nodes: [
        {
          id: 'input-1',
          type: NODE_TYPES.TEXT_INPUT,
          position: { x: 0, y: 0 },
          data: { text: 'テストテキスト' },
        },
        {
          id: 'output-1',
          type: NODE_TYPES.TEXT_OUTPUT,
          position: { x: 200, y: 0 },
          data: {},
        },
      ],
      edges: [{ id: 'e1', source: 'input-1', target: 'output-1' }],
    };

    const engine = new WorkflowEngine(definition);
    const results = await engine.execute();

    expect(results).toHaveLength(2);

    // 入力ノードの結果
    expect(results[0].nodeId).toBe('input-1');
    expect(results[0].output).toEqual({ text: 'テストテキスト' });

    // 出力ノードの結果
    expect(results[1].nodeId).toBe('output-1');
    expect(results[1].output).toEqual({ text: 'テストテキスト' });
  });

  it('テンプレートノードを含むワークフローを実行する', async () => {
    const definition: WorkflowDefinition = {
      nodes: [
        {
          id: 'input-1',
          type: NODE_TYPES.TEXT_INPUT,
          position: { x: 0, y: 0 },
          data: { text: 'World' },
        },
        {
          id: 'template-1',
          type: NODE_TYPES.TEMPLATE,
          position: { x: 200, y: 0 },
          data: { template: 'Hello, {{text}}!' },
        },
        {
          id: 'output-1',
          type: NODE_TYPES.TEXT_OUTPUT,
          position: { x: 400, y: 0 },
          data: {},
        },
      ],
      edges: [
        { id: 'e1', source: 'input-1', target: 'template-1' },
        { id: 'e2', source: 'template-1', target: 'output-1' },
      ],
    };

    const engine = new WorkflowEngine(definition);
    const results = await engine.execute();

    expect(results).toHaveLength(3);
    expect(results[1].output).toEqual({ text: 'Hello, World!' });
    expect(results[2].output).toEqual({ text: 'Hello, World!' });
  });

  it('空のワークフローを実行してもエラーにならない', async () => {
    const definition: WorkflowDefinition = { nodes: [], edges: [] };
    const engine = new WorkflowEngine(definition);
    const results = await engine.execute();
    expect(results).toEqual([]);
  });
});
