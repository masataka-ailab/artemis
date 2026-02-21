'use client';

import { Handle, Position, type NodeProps } from 'reactflow';
import { BaseNode } from './BaseNode';

// テキスト出力ノード — 処理結果のテキスト表示
export function TextOutputNode({ id, data }: NodeProps) {
  return (
    <BaseNode title="テキスト出力" color="bg-blue-50" status={data._status as string}>
      <Handle type="target" position={Position.Left} className="!bg-blue-500" />

      {/* 出力テキスト表示 */}
      <div
        data-testid={`text-output-${id}`}
        className="min-h-[60px] rounded bg-gray-50 dark:bg-gray-700 p-2 text-xs text-gray-700 dark:text-gray-300"
      >
        {(data.output as string) || '（出力待ち）'}
      </div>
    </BaseNode>
  );
}
