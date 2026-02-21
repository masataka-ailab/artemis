import { describe, it, expect } from 'vitest';
import { topologicalSort } from '../../engine/TopologicalSort';
import type { WorkflowNode, WorkflowEdge } from '@artemis/shared';

// ヘルパー: テスト用ノード生成
function createNode(id: string): WorkflowNode {
  return { id, type: 'test', position: { x: 0, y: 0 }, data: {} };
}

// ヘルパー: テスト用エッジ生成
function createEdge(source: string, target: string): WorkflowEdge {
  return { id: `${source}-${target}`, source, target };
}

describe('topologicalSort', () => {
  it('単純なDAGを正しくソートする', () => {
    // A -> B -> C, A -> C
    const nodes = [createNode('A'), createNode('B'), createNode('C')];
    const edges = [createEdge('A', 'B'), createEdge('B', 'C'), createEdge('A', 'C')];

    const result = topologicalSort(nodes, edges);
    const ids = result.map((n) => n.id);

    // Aは最初に来る
    expect(ids.indexOf('A')).toBeLessThan(ids.indexOf('B'));
    expect(ids.indexOf('A')).toBeLessThan(ids.indexOf('C'));
    // BはCより前
    expect(ids.indexOf('B')).toBeLessThan(ids.indexOf('C'));
  });

  it('線形チェーンを正しくソートする', () => {
    // A -> B -> C -> D
    const nodes = [createNode('D'), createNode('B'), createNode('A'), createNode('C')];
    const edges = [
      createEdge('A', 'B'),
      createEdge('B', 'C'),
      createEdge('C', 'D'),
    ];

    const result = topologicalSort(nodes, edges);
    const ids = result.map((n) => n.id);

    expect(ids).toEqual(['A', 'B', 'C', 'D']);
  });

  it('ダイヤモンドパターンを正しくソートする', () => {
    //     B
    //    / \
    // A     D
    //    \ /
    //     C
    const nodes = [createNode('A'), createNode('B'), createNode('C'), createNode('D')];
    const edges = [
      createEdge('A', 'B'),
      createEdge('A', 'C'),
      createEdge('B', 'D'),
      createEdge('C', 'D'),
    ];

    const result = topologicalSort(nodes, edges);
    const ids = result.map((n) => n.id);

    // Aが最初
    expect(ids[0]).toBe('A');
    // Dが最後
    expect(ids[3]).toBe('D');
    // BとCはAの後、Dの前
    expect(ids.indexOf('B')).toBeGreaterThan(ids.indexOf('A'));
    expect(ids.indexOf('C')).toBeGreaterThan(ids.indexOf('A'));
    expect(ids.indexOf('B')).toBeLessThan(ids.indexOf('D'));
    expect(ids.indexOf('C')).toBeLessThan(ids.indexOf('D'));
  });

  it('エッジなしの場合、全ノードを返す', () => {
    const nodes = [createNode('A'), createNode('B'), createNode('C')];
    const edges: WorkflowEdge[] = [];

    const result = topologicalSort(nodes, edges);
    expect(result).toHaveLength(3);
  });

  it('サイクルがある場合エラーをスローする', () => {
    // A -> B -> C -> A（サイクル）
    const nodes = [createNode('A'), createNode('B'), createNode('C')];
    const edges = [
      createEdge('A', 'B'),
      createEdge('B', 'C'),
      createEdge('C', 'A'),
    ];

    expect(() => topologicalSort(nodes, edges)).toThrow('サイクル');
  });
});
