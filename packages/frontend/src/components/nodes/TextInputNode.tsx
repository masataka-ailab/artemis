'use client';

import { useCallback } from 'react';
import { Handle, Position, type NodeProps, useReactFlow } from 'reactflow';
import { BaseNode } from './BaseNode';

// テキスト入力ノード — ユーザーからのテキスト入力
export function TextInputNode({ id, data }: NodeProps) {
  const { setNodes } = useReactFlow();

  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === id ? { ...n, data: { ...n.data, text: e.target.value } } : n,
        ),
      );
    },
    [id, setNodes],
  );

  return (
    <BaseNode title="テキスト入力" color="bg-green-50" status={data._status as string}>
      <div>
        <label className="block text-xs text-gray-600 dark:text-gray-400">テキスト</label>
        <textarea
          data-testid={`text-input-${id}`}
          className="mt-1 w-full rounded border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 px-2 py-1 text-xs"
          rows={3}
          placeholder="テキストを入力..."
          value={(data.text as string) || ''}
          onChange={onChange}
        />
      </div>

      <Handle type="source" position={Position.Right} className="!bg-green-500" />
    </BaseNode>
  );
}
