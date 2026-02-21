'use client';

import { NODE_TYPES } from '@artemis/shared';

// ノードタイプの表示情報
const NODE_PALETTE_ITEMS = [
  { type: NODE_TYPES.LLM, label: 'LLM', description: 'LLMによるテキスト生成', icon: '🤖' },
  { type: NODE_TYPES.TEXT_INPUT, label: 'テキスト入力', description: 'テキストの入力', icon: '📝' },
  { type: NODE_TYPES.TEXT_OUTPUT, label: 'テキスト出力', description: 'テキストの表示', icon: '📤' },
  { type: NODE_TYPES.CONDITIONAL, label: '条件分岐', description: '条件による分岐', icon: '🔀' },
  { type: NODE_TYPES.TEMPLATE, label: 'テンプレート', description: 'テンプレート文字列', icon: '📋' },
];

// ノードパレット — ドラッグ可能なノードタイプ一覧
export function NodePalette() {
  // ドラッグ開始ハンドラ
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-56 border-r bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <h2 className="mb-4 text-sm font-semibold text-gray-600 dark:text-gray-400">ノード一覧</h2>
      <div className="space-y-2">
        {NODE_PALETTE_ITEMS.map((item) => (
          <div
            key={item.type}
            className="cursor-grab rounded border border-gray-200 bg-gray-50 p-3 transition-colors hover:border-blue-300 hover:bg-blue-50 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-blue-500 dark:hover:bg-blue-950"
            draggable
            onDragStart={(e) => onDragStart(e, item.type)}
          >
            <div className="flex items-center gap-2">
              <span>{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
