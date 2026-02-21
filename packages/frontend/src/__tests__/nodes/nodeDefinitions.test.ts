import { describe, it, expect } from 'vitest';
import { nodeTypes } from '../../components/nodes/nodeDefinitions';
import { NODE_TYPES } from '@artemis/shared';

describe('nodeDefinitions', () => {
  it('全てのNODE_TYPESに対応するコンポーネントがエクスポートされている', () => {
    const expectedTypes = Object.values(NODE_TYPES);

    for (const type of expectedTypes) {
      expect(nodeTypes).toHaveProperty(type);
      expect(nodeTypes[type as keyof typeof nodeTypes]).toBeDefined();
    }
  });

  it('LLMノードタイプが定義されている', () => {
    expect(nodeTypes[NODE_TYPES.LLM]).toBeDefined();
  });

  it('テキスト入力ノードタイプが定義されている', () => {
    expect(nodeTypes[NODE_TYPES.TEXT_INPUT]).toBeDefined();
  });

  it('テキスト出力ノードタイプが定義されている', () => {
    expect(nodeTypes[NODE_TYPES.TEXT_OUTPUT]).toBeDefined();
  });

  it('条件分岐ノードタイプが定義されている', () => {
    expect(nodeTypes[NODE_TYPES.CONDITIONAL]).toBeDefined();
  });

  it('テンプレートノードタイプが定義されている', () => {
    expect(nodeTypes[NODE_TYPES.TEMPLATE]).toBeDefined();
  });

  it('余分なノードタイプが含まれていない', () => {
    const expectedKeys = Object.values(NODE_TYPES);
    const actualKeys = Object.keys(nodeTypes);
    expect(actualKeys).toHaveLength(expectedKeys.length);
  });
});
