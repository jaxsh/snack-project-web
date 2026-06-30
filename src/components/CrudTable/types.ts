import type { ProColumns } from '@ant-design/pro-components';
import type React from 'react';

export type QueryRequest = {
  current?: number;
  size?: number;
  where?: Record<string, any>;
  orderBy?: { field: string; direction: 'asc' | 'desc' }[];
};

export type QueryFn<T> = (
  params: QueryRequest,
) => Promise<API.ApiResponse<API.PageResult<T>>>;

export interface CrudTableRef {
  reload: () => void;
  reloadAndRest: () => void;
  clearSelected: () => void;
}

// ── JSON Schema foundation types (future: auto-generate columns from fields) ──

export type FieldType =
  | 'string'
  | 'number'
  | 'datetime'
  | 'select'
  | 'boolean'
  | 'avatar';

export interface FieldDef<T = any> {
  key: string;
  title: string;
  type?: FieldType;
  searchType?: 'like' | 'eq';
  valueEnum?: Record<string | number, { text: string; status?: string }>;
  render?: (value: any, record: T) => React.ReactNode;
  hideInTable?: boolean;
  hideInSearch?: boolean;
  sortable?: boolean;
  ellipsis?: boolean;
  copyable?: boolean;
}

// ── Operation column types ───────────────────────────────────────────────────

export interface CrudEditOperation<T> {
  permission?: string;
  render: (record: T, reload: () => void) => React.ReactNode;
}

export interface CrudDeleteOperation<T> {
  permission?: string;
  fn: (id: string | number) => Promise<any>;
  nameFn?: (record: T) => string;
}

export interface CrudInlineOperation<T> {
  key: string;
  permission?: string;
  render: (record: T, reload: () => void) => React.ReactNode;
}

export interface CrudDropdownOperation<T> {
  key: string;
  label: string | React.ReactNode;
  icon?: React.ReactNode;
  permission?: string;
  danger?: boolean;
  disabled?: (record: T) => boolean;
  onClick: (record: T) => void;
}

export interface CrudTableOperations<T extends Record<string, any>> {
  edit?: CrudEditOperation<T>;
  delete?: CrudDeleteOperation<T>;
  inline?: CrudInlineOperation<T>[];
  dropdown?: CrudDropdownOperation<T>[];
}

export interface CrudTablePermissions {
  create?: string;
  batchDelete?: string;
}

export interface CrudTableProps<T extends Record<string, any>> {
  ref?: React.Ref<CrudTableRef>;

  columns: ProColumns<T>[];
  queryFn: QueryFn<T>;
  likeFields?: string[];
  fixedWhere?: Record<string, any>;
  defaultOrderBy?: QueryRequest['orderBy'];
  rowKey?: string;

  search?: false;

  permissions?: CrudTablePermissions;
  createForm?: (onSuccess: () => void) => React.ReactNode;
  batchDeleteFn?: (ids: string) => Promise<any>;

  operations?: CrudTableOperations<T>;

  // fields?: FieldDef<T>[];  // future: auto-generate columns from JSON Schema
}
