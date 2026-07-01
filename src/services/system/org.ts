import { request } from '@umijs/max';

/** 获取组织树 GET /api/upms/orgs/tree */
export async function getOrgTree(options?: Record<string, any>) {
  return request<API.ApiResponse<API.TreeNode<API.SysOrgVO>[]>>(
    '/api/upms/orgs/tree',
    {
      method: 'GET',
      ...(options || {}),
    },
  );
}

/** 创建组织 POST /api/upms/orgs */
export async function createOrg(
  body: API.SysOrgDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>('/api/upms/orgs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: body,
    ...(options || {}),
  });
}

/** 更新组织 PUT /api/upms/orgs/${id} */
export async function updateOrg(
  id: number,
  body: API.SysOrgDTO,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<void>>(`/api/upms/orgs/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: body,
    ...(options || {}),
  });
}

/** 删除组织(级联删除子节点) DELETE /api/upms/orgs/${ids} */
export async function deleteOrgs(
  ids: number | number[],
  options?: Record<string, any>,
) {
  const idsStr = Array.isArray(ids) ? ids.join(',') : ids;
  return request<API.ApiResponse<void>>(`/api/upms/orgs/${idsStr}`, {
    method: 'DELETE',
    ...(options || {}),
  });
}

/** 查询根节点层级名称 GET /api/upms/orgs/${rootId}/level-names */
export async function getOrgLevelNames(
  rootId: number,
  options?: Record<string, any>,
) {
  return request<API.ApiResponse<API.SysOrgLevelNameVO[]>>(
    `/api/upms/orgs/${rootId}/level-names`,
    {
      method: 'GET',
      ...(options || {}),
    },
  );
}
