import {
  API_ENDPOINTS,
  type LoginRequest,
  type LoginResponse,
  type RegisterRequest,
  type RegisterResponse,
  type ApiKeyCreateRequest,
  type ApiKeyResponse,
  type TemplateListResponse,
  type TemplateDetail,
  type ExecuteRequest,
  type ExecuteResponse,
  type SSEEvent,
  type ErrorResponse,
} from '@artemis/shared';

// APIベースURL
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

/**
 * APIクライアント — 共有型定義とエンドポイント定数を使用
 */
class ApiClient {
  private token: string | null = null;

  /**
   * 認証トークンを設定
   */
  setToken(token: string) {
    this.token = token;
  }

  /**
   * 共通のfetchラッパー
   */
  private async request<T>(
    path: string,
    options: RequestInit = {},
  ): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((options.headers as Record<string, string>) || {}),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error: ErrorResponse = await response.json();
      throw new Error(error.message || `API error: ${response.status}`);
    }

    return response.json();
  }

  // --- 認証 ---

  /** ログイン */
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await this.request<LoginResponse>(API_ENDPOINTS.AUTH_LOGIN, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    this.token = response.token;
    return response;
  }

  /** ユーザー登録 */
  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await this.request<RegisterResponse>(API_ENDPOINTS.AUTH_REGISTER, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    this.token = response.token;
    return response;
  }

  // --- APIキー管理 ---

  /** APIキー一覧取得 */
  async getApiKeys(): Promise<ApiKeyResponse[]> {
    return this.request<ApiKeyResponse[]>(API_ENDPOINTS.KEYS);
  }

  /** APIキー作成 */
  async createApiKey(data: ApiKeyCreateRequest): Promise<ApiKeyResponse> {
    return this.request<ApiKeyResponse>(API_ENDPOINTS.KEYS, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /** APIキー削除 */
  async deleteApiKey(id: string): Promise<void> {
    await this.request<void>(`${API_ENDPOINTS.KEYS}/${id}`, {
      method: 'DELETE',
    });
  }

  // --- テンプレート ---

  /** テンプレート一覧取得 */
  async getTemplates(): Promise<TemplateListResponse> {
    return this.request<TemplateListResponse>(API_ENDPOINTS.TEMPLATES);
  }

  /** テンプレート詳細取得 */
  async getTemplate(id: string): Promise<TemplateDetail> {
    return this.request<TemplateDetail>(API_ENDPOINTS.TEMPLATE_DETAIL(id));
  }

  // --- テンプレート実行 ---

  /** テンプレート実行（同期） */
  async executeTemplate(data: ExecuteRequest): Promise<ExecuteResponse> {
    return this.request<ExecuteResponse>(API_ENDPOINTS.EXECUTE, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /** テンプレート実行（SSEストリーミング） */
  async *executeTemplateStream(data: ExecuteRequest): AsyncGenerator<SSEEvent> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${BASE_URL}${API_ENDPOINTS.EXECUTE_STREAM}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error: ErrorResponse = await response.json();
      throw new Error(error.message || `API error: ${response.status}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('レスポンスボディが読み取れません');
    }

    const decoder = new TextDecoder();
    let buffer = '';

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim();
            if (data === '[DONE]') return;
            try {
              yield JSON.parse(data) as SSEEvent;
            } catch {
              // JSON解析エラーは無視
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  }
}

// シングルトンインスタンス
export const apiClient = new ApiClient();
