'use client';

import { Handle, Position, type NodeProps } from 'reactflow';
import { BaseNode } from './BaseNode';

// 条件分岐ノード — 条件に基づいて処理を分岐
export function ConditionalNode({ data }: NodeProps) {
  return (
    <BaseNode title="条件分岐" color="bg-yellow-50" status={data._status as string}>
      <Handle type="target" position={Position.Left} className="!bg-yellow-500" />

      {/* 条件式 */}
      <div>
        <label className="block text-xs text-gray-600 dark:text-gray-400">条件式</label>
        <input
          type="text"
          className="mt-1 w-full rounded border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 px-2 py-1 text-xs"
          placeholder="例: output.includes('yes')"
          defaultValue={data.condition as string || ''}
        />
      </div>

      {/* True出力 */}
      <div className="mt-2 flex items-center justify-end text-xs text-green-600">
        True
        <Handle
          type="source"
          position={Position.Right}
          id="true"
          className="!bg-green-500"
          style={{ top: '60%' }}
        />
      </div>

      {/* False出力 */}
      <div className="mt-1 flex items-center justify-end text-xs text-red-600">
        False
        <Handle
          type="source"
          position={Position.Right}
          id="false"
          className="!bg-red-500"
          style={{ top: '80%' }}
        />
      </div>
    </BaseNode>
  );
}
