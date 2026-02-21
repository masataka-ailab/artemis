import type { WorkflowNode, WorkflowEdge } from '@artemis/shared';

/**
 * トポロジカルソート — Kahnのアルゴリズムを使用してDAGのノードを実行順序に並べる
 * @param nodes ワークフローのノード配列
 * @param edges ワークフローのエッジ配列
 * @returns 実行順にソートされたノード配列
 * @throws DAGにサイクルが含まれる場合エラー
 */
export function topologicalSort(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
): WorkflowNode[] {
  // 入次数の計算
  const inDegree = new Map<string, number>();
  const adjacency = new Map<string, string[]>();

  for (const node of nodes) {
    inDegree.set(node.id, 0);
    adjacency.set(node.id, []);
  }

  for (const edge of edges) {
    inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
    adjacency.get(edge.source)?.push(edge.target);
  }

  // 入次数0のノードをキューに追加
  const queue: string[] = [];
  for (const [nodeId, degree] of inDegree) {
    if (degree === 0) {
      queue.push(nodeId);
    }
  }

  // BFSでトポロジカル順序を構築
  const sorted: string[] = [];
  while (queue.length > 0) {
    const current = queue.shift()!;
    sorted.push(current);

    for (const neighbor of adjacency.get(current) || []) {
      const newDegree = (inDegree.get(neighbor) || 0) - 1;
      inDegree.set(neighbor, newDegree);
      if (newDegree === 0) {
        queue.push(neighbor);
      }
    }
  }

  // サイクル検出
  if (sorted.length !== nodes.length) {
    throw new Error('ワークフローにサイクルが含まれています');
  }

  // ノードIDからノードオブジェクトへ変換
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  return sorted.map((id) => nodeMap.get(id)!);
}
