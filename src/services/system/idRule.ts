import { request } from '@umijs/max';

/** 查询ID规则列表 POST /api/upms/id-rules/query */
export async function queryIdRules(
  body: {
    current?: number;
    size?: number;
    where?: Record<string, any>;
    orderBy?: { field: string; direction: 'asc' | 'desc' }[];
  },
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.PageResult<API.SysIdRuleVO>>>(
    '/api/upms/id-rules/query',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: body,
      ...(options || {}),
    },
  );
}

/** 创建ID规则 POST /api/upms/id-rules */
export async function createIdRule(
  body: API.SysIdRuleDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>('/api/upms/id-rules', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: body,
    ...(options || {}),
  });
}

/** 获取ID规则详情 GET /api/upms/id-rules/${id} */
export async function getIdRuleById(id: number, options?: Record<string, any>) {
  return request<API.ApiResponse<API.SysIdRuleVO>>(`/api/upms/id-rules/${id}`, {
    method: 'GET',
    ...(options || {}),
  });
}

/** 更新ID规则 PUT /api/upms/id-rules/${id} */
export async function updateIdRule(
  id: number,
  body: API.SysIdRuleDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>(`/api/upms/id-rules/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: body,
    ...(options || {}),
  });
}

/** 删除ID规则 DELETE /api/upms/id-rules/${ids} */
export async function deleteIdRules(
  ids: string | number | (string | number)[],
  options?: Record<string, any>,
) {
  const idsStr = Array.isArray(ids) ? ids.join(',') : ids;
  return request<API.ApiResponse<void>>(`/api/upms/id-rules/${idsStr}`, {
    method: 'DELETE',
    ...(options || {}),
  });
}
