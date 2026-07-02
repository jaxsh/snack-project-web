import { request } from '@umijs/max';

/** 查询登录日志列表 POST /api/upms/login-logs/query */
export async function queryLoginLogs(
  body: {
    current?: number;
    size?: number;
    where?: Record<string, any>;
    orderBy?: { field: string; direction: 'asc' | 'desc' }[];
  },
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.PageResult<API.SysLoginLogVO>>>(
    '/api/upms/login-logs/query',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: body,
      ...(options || {}),
    },
  );
}
