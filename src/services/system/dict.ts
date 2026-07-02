import { request } from '@umijs/max';

/** 查询字典类型列表 POST /api/upms/dict-types/query */
export async function queryDictTypes(
  body: {
    current?: number;
    size?: number;
    where?: Record<string, any>;
    orderBy?: { field: string; direction: 'asc' | 'desc' }[];
  },
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.PageResult<API.SysDictTypeVO>>>(
    '/api/upms/dict-types/query',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: body,
      ...(options || {}),
    },
  );
}

/** 创建字典类型 POST /api/upms/dict-types */
export async function createDictType(
  body: API.SysDictTypeDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>('/api/upms/dict-types', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: body,
    ...(options || {}),
  });
}

/** 获取字典类型详情 GET /api/upms/dict-types/${id} */
export async function getDictTypeById(
  id: number,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.SysDictTypeVO>>(
    `/api/upms/dict-types/${id}`,
    { method: 'GET', ...(options || {}) },
  );
}

/** 更新字典类型 PUT /api/upms/dict-types/${id} */
export async function updateDictType(
  id: number,
  body: API.SysDictTypeDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>(`/api/upms/dict-types/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: body,
    ...(options || {}),
  });
}

/** 删除字典类型 DELETE /api/upms/dict-types/${ids} */
export async function deleteDictTypes(
  ids: string | number | (string | number)[],
  options?: Record<string, any>,
) {
  const idsStr = Array.isArray(ids) ? ids.join(',') : ids;
  return request<API.ApiResponse<void>>(`/api/upms/dict-types/${idsStr}`, {
    method: 'DELETE',
    ...(options || {}),
  });
}

/** 查询字典数据列表 POST /api/upms/dict-data/query */
export async function queryDictData(
  body: {
    current?: number;
    size?: number;
    where?: Record<string, any>;
    orderBy?: { field: string; direction: 'asc' | 'desc' }[];
  },
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.PageResult<API.SysDictDataVO>>>(
    '/api/upms/dict-data/query',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: body,
      ...(options || {}),
    },
  );
}

/** 创建字典数据 POST /api/upms/dict-data */
export async function createDictData(
  body: API.SysDictDataDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>('/api/upms/dict-data', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: body,
    ...(options || {}),
  });
}

/** 获取字典数据详情 GET /api/upms/dict-data/${id} */
export async function getDictDataById(
  id: number,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.SysDictDataVO>>(
    `/api/upms/dict-data/${id}`,
    { method: 'GET', ...(options || {}) },
  );
}

/** 按类型获取字典数据 GET /api/upms/dict-data/type/${dictType} */
export async function getDictDataByType(
  dictType: string,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.SysDictDataVO[]>>(
    `/api/upms/dict-data/type/${dictType}`,
    { method: 'GET', ...(options || {}) },
  );
}

/** 更新字典数据 PUT /api/upms/dict-data/${id} */
export async function updateDictData(
  id: number,
  body: API.SysDictDataDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>(`/api/upms/dict-data/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: body,
    ...(options || {}),
  });
}

/** 删除字典数据 DELETE /api/upms/dict-data/${ids} */
export async function deleteDictData(
  ids: string | number | (string | number)[],
  options?: Record<string, any>,
) {
  const idsStr = Array.isArray(ids) ? ids.join(',') : ids;
  return request<API.ApiResponse<void>>(`/api/upms/dict-data/${idsStr}`, {
    method: 'DELETE',
    ...(options || {}),
  });
}
