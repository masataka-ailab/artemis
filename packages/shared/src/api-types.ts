// APIリクエスト/レスポンス型定義

// --- 認証 ---
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface RegisterResponse {
  token: string;
  refreshToken: string;
}

// --- APIキー管理 ---
export interface ApiKeyCreateRequest {
  provider: 'anthropic' | 'openai' | 'ollama';
  key: string;
  label?: string;
}

export interface ApiKeyResponse {
  id: string;
  provider: string;
  label: string;
  maskedKey: string;
  createdAt: string;
}

// --- テンプレート ---
export interface TemplateSummary {
  id: string;
  title: string;
  description: string;
  price: number;
  isFree: boolean;
  status: string;
}

export interface TemplateListResponse {
  templates: TemplateSummary[];
  total: number;
}

export interface TemplateDetail extends TemplateSummary {
  authorName: string;
  toolPreset: string;
  inputSchema: Record<string, unknown>;
  outputSchema: Record<string, unknown>;
}

// --- テンプレート実行 ---
export interface ExecuteRequest {
  templateId: string;
  inputs: Record<string, string>;
}

export interface ExecuteResponse {
  outputs: Record<string, string>;
  tokensUsed: number;
  costEstimate: number;
  executionId: string;
}

// --- SSEイベント ---
export interface SSEEvent {
  type: 'node_start' | 'node_complete' | 'node_error' | 'text_delta' | 'result';
  nodeId?: string;
  data: unknown;
}

// --- 汎用 ---
export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
}
