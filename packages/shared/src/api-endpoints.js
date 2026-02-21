// APIエンドポイント定数
export const API_ENDPOINTS = {
    AUTH_LOGIN: '/api/auth/login',
    AUTH_REGISTER: '/api/auth/register',
    AUTH_REFRESH: '/api/auth/refresh',
    KEYS: '/api/keys',
    TEMPLATES: '/api/templates',
    TEMPLATE_DETAIL: (id) => `/api/templates/${id}`,
    EXECUTE: '/api/execute',
    EXECUTE_STREAM: '/api/execute/stream',
    USERS_ME: '/api/users/me',
};
//# sourceMappingURL=api-endpoints.js.map