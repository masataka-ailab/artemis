import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { API_ENDPOINTS } from '@artemis/shared';

// fetchのモック
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('apiClient', () => {
  let apiClient: typeof import('../../lib/api-client').apiClient;

  beforeEach(async () => {
    vi.resetModules();
    mockFetch.mockReset();
    // モジュールを再インポートして状態をリセット
    const mod = await import('../../lib/api-client');
    apiClient = mod.apiClient;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // レスポンスヘルパー
  function mockResponse(data: unknown, status = 200) {
    mockFetch.mockResolvedValueOnce({
      ok: status >= 200 && status < 300,
      status,
      json: () => Promise.resolve(data),
    });
  }

  it('loginが正しいエンドポイントを使用する', async () => {
    mockResponse({ token: 'test-token', refreshToken: 'test-refresh' });

    await apiClient.login({ email: 'test@example.com', password: 'password' });

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(API_ENDPOINTS.AUTH_LOGIN),
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('registerが正しいエンドポイントを使用する', async () => {
    mockResponse({ token: 'test-token', refreshToken: 'test-refresh' });

    await apiClient.register({ email: 'test@example.com', password: 'password', name: 'Test' });

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(API_ENDPOINTS.AUTH_REGISTER),
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('getApiKeysが正しいエンドポイントを使用する', async () => {
    mockResponse([]);

    await apiClient.getApiKeys();

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(API_ENDPOINTS.KEYS),
      expect.any(Object),
    );
  });

  it('createApiKeyが正しいエンドポイントを使用する', async () => {
    mockResponse({ id: '1', provider: 'anthropic', label: 'test', maskedKey: 'sk-...', createdAt: '' });

    await apiClient.createApiKey({ provider: 'anthropic', key: 'sk-test', label: 'test' });

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(API_ENDPOINTS.KEYS),
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('deleteApiKeyが正しいエンドポイントを使用する', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 204,
      json: () => Promise.resolve(undefined),
    });

    await apiClient.deleteApiKey('key-123');

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${API_ENDPOINTS.KEYS}/key-123`),
      expect.objectContaining({ method: 'DELETE' }),
    );
  });

  it('getTemplatesが正しいエンドポイントを使用する', async () => {
    mockResponse({ templates: [], total: 0 });

    await apiClient.getTemplates();

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(API_ENDPOINTS.TEMPLATES),
      expect.any(Object),
    );
  });

  it('getTemplateが正しいエンドポイントを使用する', async () => {
    mockResponse({ id: 'tmpl-1', title: 'Test' });

    await apiClient.getTemplate('tmpl-1');

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(API_ENDPOINTS.TEMPLATE_DETAIL('tmpl-1')),
      expect.any(Object),
    );
  });

  it('executeTemplateが正しいエンドポイントを使用する', async () => {
    mockResponse({ outputs: {}, tokensUsed: 0, costEstimate: 0, executionId: 'exec-1' });

    await apiClient.executeTemplate({ templateId: 'tmpl-1', inputs: {} });

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(API_ENDPOINTS.EXECUTE),
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('loginの後にAuthorizationヘッダーが設定される', async () => {
    mockResponse({ token: 'my-token', refreshToken: 'refresh' });
    await apiClient.login({ email: 'test@example.com', password: 'password' });

    mockResponse({ templates: [], total: 0 });
    await apiClient.getTemplates();

    const lastCall = mockFetch.mock.calls[1];
    expect(lastCall[1].headers).toHaveProperty('Authorization', 'Bearer my-token');
  });

  it('APIエラー時にエラーをスローする', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: () => Promise.resolve({ error: 'Unauthorized', message: '認証が必要です', statusCode: 401 }),
    });

    await expect(apiClient.login({ email: 'test@example.com', password: 'wrong' })).rejects.toThrow(
      '認証が必要です',
    );
  });
});
