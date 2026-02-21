'use client';

import { useTheme } from '@/components/ThemeProvider';

interface ToolbarProps {
  onSave: () => void;
  onLoad: () => void;
  onRun: () => void;
  isRunning?: boolean;
}

// ツールバー — 保存・読み込み・実行ボタン
export function Toolbar({ onSave, onLoad, onRun, isRunning }: ToolbarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-2 border-b bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800">
      <h1 className="mr-4 text-lg font-bold text-gray-800 dark:text-gray-100">Artemis</h1>

      <button
        onClick={onSave}
        className="rounded bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
      >
        保存
      </button>
      <button
        onClick={onLoad}
        className="rounded bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
      >
        読み込み
      </button>
      <button
        data-testid="run-button"
        onClick={onRun}
        disabled={isRunning}
        className={`rounded px-3 py-1.5 text-sm font-medium text-white ${
          isRunning
            ? 'cursor-not-allowed bg-blue-400'
            : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {isRunning ? '実行中...' : '実行'}
      </button>

      {/* 右寄せエリア: テーマ切り替え（将来プロフィールボタンも配置） */}
      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="rounded p-1.5 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
          aria-label={theme === 'light' ? 'ダークモードに切り替え' : 'ライトモードに切り替え'}
        >
          {theme === 'light' ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
              <path fillRule="evenodd" d="M7.455 2.004a.75.75 0 0 1 .26.77 7 7 0 0 0 9.958 7.967.75.75 0 0 1 1.067.853A8.5 8.5 0 1 1 6.647 1.921a.75.75 0 0 1 .808.083Z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
              <path d="M10 2a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 2ZM10 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 15ZM10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM15.657 5.404a.75.75 0 1 0-1.06-1.06l-1.061 1.06a.75.75 0 0 0 1.06 1.06l1.06-1.06ZM6.464 14.596a.75.75 0 1 0-1.06-1.06l-1.06 1.06a.75.75 0 0 0 1.06 1.06l1.06-1.06ZM18 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 18 10ZM5 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 5 10ZM14.596 15.657a.75.75 0 0 0 1.06-1.06l-1.06-1.061a.75.75 0 1 0-1.06 1.06l1.06 1.06ZM5.404 6.464a.75.75 0 0 0 1.06-1.06l-1.06-1.06a.75.75 0 1 0-1.06 1.06l1.06 1.06Z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
