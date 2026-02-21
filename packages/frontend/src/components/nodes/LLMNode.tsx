'use client';

import { useCallback } from 'react';
import { Handle, Position, type NodeProps, useReactFlow } from 'reactflow';
import { BaseNode } from './BaseNode';

// LLMノード — LLMによるテキスト生成処理ノード
export function LLMNode({ id, data }: NodeProps) {
  const { setNodes } = useReactFlow();

  const onModelChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === id ? { ...n, data: { ...n.data, model: e.target.value } } : n,
        ),
      );
    },
    [id, setNodes],
  );

  const onPromptChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === id ? { ...n, data: { ...n.data, systemPrompt: e.target.value } } : n,
        ),
      );
    },
    [id, setNodes],
  );

  return (
    <BaseNode title="LLM" color="bg-purple-50" status={data._status as string}>
      <Handle type="target" position={Position.Left} className="!bg-purple-500" />

      <div className="mb-2">
        <label className="block text-xs text-gray-600 dark:text-gray-400">モデル</label>
        <select
          className="mt-1 w-full rounded border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 px-2 py-1 text-xs"
          value={(data.model as string) || 'claude-sonnet'}
          onChange={onModelChange}
        >
          <option value="claude-sonnet">Claude Sonnet</option>
          <option value="claude-opus">Claude Opus</option>
          <option value="gpt-4o">GPT-4o</option>
        </select>
      </div>

      <div>
        <label className="block text-xs text-gray-600 dark:text-gray-400">システムプロンプト</label>
        <textarea
          className="mt-1 w-full rounded border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 px-2 py-1 text-xs"
          rows={3}
          placeholder="システムプロンプトを入力..."
          value={(data.systemPrompt as string) || ''}
          onChange={onPromptChange}
        />
      </div>

      <Handle type="source" position={Position.Right} className="!bg-purple-500" />
    </BaseNode>
  );
}
