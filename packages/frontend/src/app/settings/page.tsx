'use client';

import { useState } from 'react';
import type { ApiKeyCreateRequest, ApiKeyResponse } from '@artemis/shared';

// APIキー管理ページ
export default function SettingsPage() {
  const [keys, setKeys] = useState<ApiKeyResponse[]>([]);
  const [provider, setProvider] = useState<ApiKeyCreateRequest['provider']>('anthropic');
  const [keyValue, setKeyValue] = useState('');
  const [label, setLabel] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // APIキー追加ハンドラ
  const handleAddKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const request: ApiKeyCreateRequest = {
        provider,
        key: keyValue,
        label: label || undefined,
      };

      // TODO: api-clientを使ってバックエンドに送信
      const newKey: ApiKeyResponse = {
        id: crypto.randomUUID(),
        provider: request.provider,
        label: request.label || request.provider,
        maskedKey: `${request.key.slice(0, 4)}...${request.key.slice(-4)}`,
        createdAt: new Date().toISOString(),
      };

      setKeys((prev) => [...prev, newKey]);
      setKeyValue('');
      setLabel('');
    } finally {
      setIsLoading(false);
    }
  };

  // APIキー削除ハンドラ
  const handleDeleteKey = (id: string) => {
    setKeys((prev) => prev.filter((k) => k.id !== id));
  };

  return (
    <div className="mx-auto max-w-2xl p-8">
      <h1 className="mb-8 text-2xl font-bold">設定 - APIキー管理</h1>

      {/* APIキー追加フォーム */}
      <form onSubmit={handleAddKey} className="mb-8 rounded-lg border bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-4 text-lg font-semibold">新しいAPIキーを追加</h2>

        <div className="mb-4">
          <label htmlFor="provider" className="mb-1 block text-sm font-medium dark:text-gray-300">
            プロバイダー
          </label>
          <select
            id="provider"
            value={provider}
            onChange={(e) => setProvider(e.target.value as ApiKeyCreateRequest['provider'])}
            className="w-full rounded border px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
          >
            <option value="anthropic">Anthropic</option>
            <option value="openai">OpenAI</option>
            <option value="ollama">Ollama</option>
          </select>
        </div>

        <div className="mb-4">
          <label htmlFor="apiKey" className="mb-1 block text-sm font-medium dark:text-gray-300">
            APIキー
          </label>
          <input
            id="apiKey"
            type="password"
            value={keyValue}
            onChange={(e) => setKeyValue(e.target.value)}
            placeholder="sk-..."
            required
            className="w-full rounded border px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="label" className="mb-1 block text-sm font-medium dark:text-gray-300">
            ラベル（任意）
          </label>
          <input
            id="label"
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="例: 本番用キー"
            className="w-full rounded border px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !keyValue}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? '追加中...' : 'キーを追加'}
        </button>
      </form>

      {/* 保存済みキー一覧 */}
      <div className="rounded-lg border bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-4 text-lg font-semibold">保存済みキー</h2>
        {keys.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">まだAPIキーが登録されていません。</p>
        ) : (
          <ul className="space-y-3">
            {keys.map((key) => (
              <li key={key.id} className="flex items-center justify-between rounded border p-3 dark:border-gray-700">
                <div>
                  <span className="font-medium">{key.label}</span>
                  <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">({key.provider})</span>
                  <span className="ml-2 font-mono text-sm text-gray-400 dark:text-gray-500">{key.maskedKey}</span>
                </div>
                <button
                  onClick={() => handleDeleteKey(key.id)}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  削除
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
