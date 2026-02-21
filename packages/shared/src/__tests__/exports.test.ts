import { describe, it, expect } from 'vitest';
import * as shared from '../index';

describe('shared パッケージのexport確認', () => {
  it('API_ENDPOINTS がエクスポートされている', () => {
    expect(shared.API_ENDPOINTS).toBeDefined();
    expect(shared.API_ENDPOINTS.AUTH_LOGIN).toBe('/api/auth/login');
    expect(shared.API_ENDPOINTS.AUTH_REGISTER).toBe('/api/auth/register');
    expect(shared.API_ENDPOINTS.KEYS).toBe('/api/keys');
    expect(shared.API_ENDPOINTS.TEMPLATES).toBe('/api/templates');
    expect(shared.API_ENDPOINTS.EXECUTE).toBe('/api/execute');
    expect(shared.API_ENDPOINTS.EXECUTE_STREAM).toBe('/api/execute/stream');
  });

  it('TEMPLATE_DETAIL が動的パスを生成する', () => {
    expect(shared.API_ENDPOINTS.TEMPLATE_DETAIL('abc-123')).toBe('/api/templates/abc-123');
  });

  it('NODE_TYPES がエクスポートされている', () => {
    expect(shared.NODE_TYPES).toBeDefined();
    expect(shared.NODE_TYPES.LLM).toBe('llm');
    expect(shared.NODE_TYPES.TEXT_INPUT).toBe('textInput');
    expect(shared.NODE_TYPES.TEXT_OUTPUT).toBe('textOutput');
    expect(shared.NODE_TYPES.CONDITIONAL).toBe('conditional');
    expect(shared.NODE_TYPES.TEMPLATE).toBe('template');
  });

  it('型がインポート可能であること（コンパイル時チェック）', () => {
    // 型のインスタンスを作成してexportが正しいことを確認
    const loginReq: shared.LoginRequest = { email: 'test@example.com', password: 'pass' };
    expect(loginReq.email).toBe('test@example.com');

    const node: shared.WorkflowNode = {
      id: '1',
      type: 'llm',
      position: { x: 0, y: 0 },
      data: {},
    };
    expect(node.id).toBe('1');

    const edge: shared.WorkflowEdge = { id: 'e1', source: '1', target: '2' };
    expect(edge.source).toBe('1');

    const workflow: shared.WorkflowDefinition = { nodes: [node], edges: [edge] };
    expect(workflow.nodes).toHaveLength(1);
  });
});
