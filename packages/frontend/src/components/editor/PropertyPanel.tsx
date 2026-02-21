'use client';

import type { WorkflowNode } from '@artemis/shared';

interface PropertyPanelProps {
  selectedNode: WorkflowNode | null;
}

// プロパティパネル — 選択中ノードのプロパティ表示・編集
export function PropertyPanel({ selectedNode }: PropertyPanelProps) {
  if (!selectedNode) {
    return (
      <div className="w-64 border-l bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">ノードを選択してください</p>
      </div>
    );
  }

  return (
    <div className="w-64 border-l bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <h2 className="mb-4 text-sm font-semibold text-gray-600 dark:text-gray-400">プロパティ</h2>

      <div className="space-y-3">
        {/* ノードID */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">ID</label>
          <p className="font-mono text-sm">{selectedNode.id}</p>
        </div>

        {/* ノードタイプ */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">タイプ</label>
          <p className="text-sm">{selectedNode.type}</p>
        </div>

        {/* 位置 */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">位置</label>
          <p className="text-sm">
            x: {Math.round(selectedNode.position.x)}, y: {Math.round(selectedNode.position.y)}
          </p>
        </div>

        {/* データプロパティ */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400">データ</label>
          <pre className="mt-1 max-h-48 overflow-auto rounded bg-gray-50 p-2 text-xs dark:bg-gray-700">
            {JSON.stringify(selectedNode.data, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
