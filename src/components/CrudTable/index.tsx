import { DeleteOutlined, MoreOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { useAccess, useIntl } from '@umijs/max';
import { App, Dropdown, Popconfirm, Space, theme } from 'antd';
import React, { useImperativeHandle, useRef } from 'react';
import type { CrudTableProps } from './types';

function CrudTable<T extends Record<string, any>>({
  ref,
  columns,
  queryFn,
  likeFields = [],
  fixedWhere,
  defaultOrderBy,
  rowKey = 'id',
  search: searchProp,
  permissions = {},
  createForm,
  batchDeleteFn,
  operations,
}: CrudTableProps<T>) {
  const actionRef = useRef<ActionType>(undefined);
  const { modal, message } = App.useApp();
  const intl = useIntl();
  const { canAccess } = useAccess();
  const { token } = theme.useToken();

  useImperativeHandle(ref, () => ({
    reload: () => actionRef.current?.reload(),
    reloadAndRest: () => actionRef.current?.reloadAndRest?.(),
    clearSelected: () => actionRef.current?.clearSelected?.(),
  }));

  const { mutate: batchDeleteRun, isPending: batchDeletePending } = useMutation(
    {
      mutationFn: batchDeleteFn
        ? (ids: string) => batchDeleteFn(ids)
        : async () => {},
      onSuccess: () => {
        void message.success(
          intl.formatMessage({ id: 'pages.common.feedback.delete.success' }),
        );
        actionRef.current?.clearSelected?.();
        actionRef.current?.reloadAndRest?.();
      },
    },
  );

  const { mutate: deleteRun } = useMutation({
    mutationFn: (id: string | number) =>
      operations?.delete?.fn(id) ?? Promise.resolve(undefined),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({ id: 'pages.common.feedback.delete.success' }),
      );
      actionRef.current?.reloadAndRest?.();
    },
  });

  const handleTableRequest = async (
    params: any & { pageSize?: number; current?: number },
    sort: any,
  ) => {
    const { current, pageSize, ...searchParams } = params;
    const where: Record<string, any> = { ...fixedWhere };
    for (const [key, val] of Object.entries(searchParams)) {
      if (val !== undefined && val !== null && val !== '') {
        where[key] = likeFields.includes(key) ? { _like: val } : { _eq: val };
      }
    }
    const sortedOrderBy = Object.entries(sort).map(([field, direction]) => ({
      field,
      direction: direction === 'ascend' ? ('asc' as const) : ('desc' as const),
    }));
    const orderBy =
      sortedOrderBy.length > 0 ? sortedOrderBy : (defaultOrderBy ?? []);
    try {
      const response = await queryFn({
        current,
        size: pageSize,
        where,
        orderBy,
      });
      return {
        data: response.data?.records || [],
        success: true,
        total: response.data?.total || 0,
      };
    } catch {
      return { data: [], success: false, total: 0 };
    }
  };

  const handleBatchDelete = (selectedRowKeys: React.Key[]) => {
    if (!selectedRowKeys.length) return;
    modal.confirm({
      title: intl.formatMessage({ id: 'pages.common.action.confirmDelete' }),
      content: intl.formatMessage(
        { id: 'pages.common.feedback.batchDelete.confirm' },
        { count: selectedRowKeys.length },
      ),
      okText: intl.formatMessage({ id: 'pages.common.action.ok' }),
      okType: 'danger',
      cancelText: intl.formatMessage({ id: 'pages.common.action.cancel' }),
      onOk: () => batchDeleteRun(selectedRowKeys.join(',')),
    });
  };

  const optionColumn: ProColumns<T> | null = operations
    ? {
        title: intl.formatMessage({ id: 'pages.common.action.columnLabel' }),
        valueType: 'option',
        key: 'option',
        onHeaderCell: () => ({ style: { whiteSpace: 'nowrap' as const } }),
        onCell: () => ({ style: { whiteSpace: 'nowrap' as const } }),
        render: (_, record) => {
          const reload = () => actionRef.current?.reload();
          const dropdownItems = (operations.dropdown ?? [])
            .filter((op) => !op.permission || canAccess(op.permission))
            .map((op) => ({
              key: op.key,
              label: op.label,
              icon: op.icon,
              danger: op.danger,
              disabled: op.disabled?.(record),
              onClick: () => op.onClick(record),
            }));

          const singleDropdown =
            dropdownItems.length === 1 ? dropdownItems[0] : null;

          return (
            <Space size="middle">
              {operations.edit &&
                (!operations.edit.permission ||
                  canAccess(operations.edit.permission)) &&
                operations.edit.render(record, reload)}
              {operations.delete &&
                (!operations.delete.permission ||
                  canAccess(operations.delete.permission)) && (
                  <Popconfirm
                    title={intl.formatMessage({
                      id: 'pages.common.action.confirmDelete',
                    })}
                    description={
                      operations.delete.nameFn
                        ? intl.formatMessage(
                            { id: 'pages.common.feedback.delete.confirm' },
                            { name: operations.delete.nameFn(record) },
                          )
                        : undefined
                    }
                    onConfirm={() => deleteRun(record[rowKey])}
                    okText={intl.formatMessage({
                      id: 'pages.common.action.ok',
                    })}
                    cancelText={intl.formatMessage({
                      id: 'pages.common.action.cancel',
                    })}
                  >
                    <a style={{ color: token.colorError }}>
                      <DeleteOutlined style={{ marginRight: 4 }} />
                      {intl.formatMessage({ id: 'pages.common.action.delete' })}
                    </a>
                  </Popconfirm>
                )}
              {(operations.inline ?? [])
                .filter((op) => !op.permission || canAccess(op.permission))
                .map((op) => (
                  <React.Fragment key={op.key}>
                    {op.render(record, reload)}
                  </React.Fragment>
                ))}
              {singleDropdown && (
                <a
                  onClick={singleDropdown.onClick}
                  style={
                    singleDropdown.danger
                      ? { color: token.colorError }
                      : undefined
                  }
                >
                  {singleDropdown.icon}
                  {singleDropdown.label}
                </a>
              )}
              {dropdownItems.length >= 2 && (
                <Dropdown menu={{ items: dropdownItems }}>
                  <a onClick={(e) => e.preventDefault()}>
                    <MoreOutlined style={{ cursor: 'pointer' }} />
                  </a>
                </Dropdown>
              )}
            </Space>
          );
        },
      }
    : null;

  const allColumns = optionColumn ? [...columns, optionColumn] : columns;

  const hasBatchDelete = !!permissions.batchDelete && !!batchDeleteFn;

  return (
    <ProTable<T>
      actionRef={actionRef}
      rowKey={rowKey}
      search={
        searchProp === false
          ? false
          : { labelWidth: 'auto', defaultCollapsed: false }
      }
      pagination={{ defaultPageSize: 10, showSizeChanger: true }}
      rowSelection={hasBatchDelete ? {} : undefined}
      tableAlertOptionRender={
        hasBatchDelete
          ? ({ selectedRowKeys, onCleanSelected }) => (
              <Space size={16}>
                {canAccess(permissions.batchDelete ?? '') && (
                  <a
                    onClick={() => handleBatchDelete(selectedRowKeys)}
                    style={{ color: token.colorError }}
                  >
                    <DeleteOutlined />{' '}
                    {intl.formatMessage({
                      id: 'pages.common.action.batchDelete',
                    })}
                    {batchDeletePending && '...'}
                  </a>
                )}
                <a onClick={onCleanSelected}>
                  {intl.formatMessage({
                    id: 'pages.common.action.clearSelection',
                  })}
                </a>
              </Space>
            )
          : undefined
      }
      toolBarRender={() =>
        [
          createForm &&
            permissions.create &&
            canAccess(permissions.create) &&
            createForm(() => actionRef.current?.reload()),
        ].filter(Boolean) as React.ReactNode[]
      }
      request={handleTableRequest}
      columns={allColumns}
      scroll={{ x: 'max-content' }}
      cardBordered
      style={{ borderRadius: 8, overflow: 'hidden' }}
    />
  );
}

export default CrudTable;
export type {
  CrudTableOperations,
  CrudTablePermissions,
  CrudTableProps,
  CrudTableRef,
  FieldDef,
  QueryFn,
  QueryRequest,
} from './types';
