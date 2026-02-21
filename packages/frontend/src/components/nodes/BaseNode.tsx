'use client';

import type { ReactNode } from 'react';

interface BaseNodeProps {
  title: string;
  color?: string;
  status?: string;
  children: ReactNode;
}

// ステータス表示の設定
const STATUS_CONFIG: Record<string, { border: string; dot: string; label: string }> = {
  running: { border: 'border-yellow-400', dot: 'bg-yellow-400 animate-pulse', label: '実行中...' },
  complete: { border: 'border-green-400', dot: 'bg-green-500', label: '完了' },
  error: { border: 'border-red-400', dot: 'bg-red-500', label: 'エラー' },
};

// ベースノード — 全カスタムノード共通のラッパーコンポーネント
export function BaseNode({ title, color = 'bg-white', status, children }: BaseNodeProps) {
  const statusConfig = status ? STATUS_CONFIG[status] : null;
  const borderClass = statusConfig?.border || '';

  return (
    <div className={`min-w-[200px] rounded-lg border-2 shadow-md ${color} ${borderClass}`}>
      {/* ヘッダー */}
      <div className="flex items-center justify-between rounded-t-lg border-b bg-gray-50 dark:bg-gray-700 dark:border-gray-600 px-3 py-2">
        <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">{title}</span>
        {statusConfig && (
          <div className="flex items-center gap-1">
            <div className={`h-2 w-2 rounded-full ${statusConfig.dot}`} />
            <span className="text-[10px] text-gray-500 dark:text-gray-400">{statusConfig.label}</span>
          </div>
        )}
      </div>
      {/* ボディ */}
      <div className="p-3">{children}</div>
    </div>
  );
}
