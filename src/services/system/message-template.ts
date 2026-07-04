import { request } from '@umijs/max';

/** 查询消息模板列表 POST /api/upms/message-template/query */
export async function queryMessageTemplates(
  body: {
    current?: number;
    size?: number;
    where?: Record<string, any>;
    orderBy?: { field: string; direction: 'asc' | 'desc' }[];
  },
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.PageResult<API.SysMessageTemplateVO>>>(
    '/api/upms/message-template/query',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      data: body,
      ...(options || {}),
    },
  );
}

/** 获取消息模板详情 GET /api/upms/message-template/{id} */
export async function getMessageTemplate(
  id: number,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.SysMessageTemplateVO>>(
    `/api/upms/message-template/${id}`,
    {
      method: 'GET',
      ...(options || {}),
    },
  );
}

/** 创建消息模板 POST /api/upms/message-template */
export async function createMessageTemplate(
  body: API.SysMessageTemplateDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>('/api/upms/message-template', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 更新消息模板 PUT /api/upms/message-template/{id} */
export async function updateMessageTemplate(
  id: number,
  body: API.SysMessageTemplateDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>(`/api/upms/message-template/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除消息模板 DELETE /api/upms/message-template/{ids} */
export async function deleteMessageTemplates(
  ids: string,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>(`/api/upms/message-template/${ids}`, {
    method: 'DELETE',
    ...(options || {}),
  });
}
