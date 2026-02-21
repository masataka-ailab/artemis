'use client';

import { Handle, Position, type NodeProps } from 'reactflow';
import { BaseNode } from './BaseNode';

// テンプレートノード — テンプレート文字列の変数置換処理
export function TemplateNode({ data }: NodeProps) {
  return (
    <BaseNode title="テンプレート" color="bg-orange-50" status={data._status as string}>
      <Handle type="target" position={Position.Left} className="!bg-orange-500" />

      {/* テンプレート文字列 */}
      <div>
        <label className="block text-xs text-gray-600 dark:text-gray-400">テンプレート</label>
        <textarea
          className="mt-1 w-full rounded border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 px-2 py-1 text-xs"
          rows={3}
          placeholder="{{input}} を使って変数を参照..."
          defaultValue={data.template as string || ''}
        />
      </div>

      <Handle type="source" position={Position.Right} className="!bg-orange-500" />
    </BaseNode>
  );
}
