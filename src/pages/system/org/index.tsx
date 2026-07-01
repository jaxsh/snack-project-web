import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  PlusCircleOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { useAccess, useIntl } from '@umijs/max';
import { App, Popconfirm, Space, Switch, Tag, theme } from 'antd';
import React, { useRef } from 'react';
import { deleteOrgs, getOrgTree, updateOrg } from '@/services/system/org';
import OrgFormDrawer from './components/OrgFormDrawer';

const flattenTree = (
  nodes: API.TreeNode<API.SysOrgVO>[],
): (API.SysOrgVO & { children?: any[] })[] =>
  nodes.map((node) => ({
    ...node.data,
    children: node.children.length > 0 ? flattenTree(node.children) : undefined,
  }));

const OrgList: React.FC = () => {
  const actionRef = useRef<ActionType>(undefined);
  const { message, modal } = App.useApp();
  const { token } = theme.useToken();
  const intl = useIntl();
  const { canAccess } = useAccess();

  const { mutate: updateStatusRun, isPending: statusPending } = useMutation({
    mutationFn: ({ id, status }: { id: number; status: number }) =>
      updateOrg(id, { status } as API.SysOrgDTO),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({ id: 'pages.common.feedback.save.success' }),
      );
      actionRef.current?.reload();
    },
  });

  const { mutate: deleteRun } = useMutation({
    mutationFn: (id: number) => deleteOrgs(id),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({ id: 'pages.common.feedback.delete.success' }),
      );
      actionRef.current?.reloadAndRest?.();
    },
  });

  const { mutate: batchDeleteRun, isPending: batchDeletePending } = useMutation(
    {
      mutationFn: (keys: React.Key[]) => deleteOrgs(keys as number[]),
      onSuccess: () => {
        void message.success(
          intl.formatMessage({ id: 'pages.common.feedback.delete.success' }),
        );
        actionRef.current?.clearSelected?.();
        actionRef.current?.reloadAndRest?.();
      },
    },
  );

  const handleRequest = async () => {
    try {
      const res = await getOrgTree();
      return {
        data: flattenTree(res.data || []),
        success: true,
        total: 0,
      };
    } catch {
      return { data: [], success: false, total: 0 };
    }
  };

  const columns: ProColumns<API.SysOrgVO & { children?: any[] }>[] = [
    {
      title: intl.formatMessage({ id: 'pages.system.org.fields.orgName' }),
      dataIndex: 'orgName',
      key: 'orgName',
    },
    {
      title: intl.formatMessage({ id: 'pages.system.org.fields.orgCode' }),
      dataIndex: 'orgCode',
      key: 'orgCode',
    },
    {
      title: intl.formatMessage({ id: 'pages.system.org.fields.levelName' }),
      dataIndex: 'levelName',
      key: 'levelName',
    },
    {
      title: intl.formatMessage({ id: 'pages.system.org.fields.location' }),
      key: 'location',
      render: (_, record) => {
        const parts = [record.province, record.city, record.district].filter(
          Boolean,
        );
        return parts.length > 0 ? parts.join(' / ') : null;
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.org.fields.contactName' }),
      dataIndex: 'contactName',
      key: 'contactName',
    },
    {
      title: intl.formatMessage({ id: 'pages.system.org.fields.contactPhone' }),
      dataIndex: 'contactPhone',
      key: 'contactPhone',
    },
    {
      title: intl.formatMessage({ id: 'pages.system.org.fields.status' }),
      dataIndex: 'status',
      key: 'status',
      render: (_, record) => {
        if (!canAccess('sys:org:status')) {
          const isEnabled = record.status === 1;
          return (
            <Tag color={isEnabled ? 'success' : 'error'}>
              {isEnabled
                ? intl.formatMessage({ id: 'pages.common.dict.status.enabled' })
                : intl.formatMessage({
                    id: 'pages.common.dict.status.disabled',
                  })}
            </Tag>
          );
        }
        return (
          <Switch
            size="small"
            checkedChildren={<CheckOutlined />}
            unCheckedChildren={<CloseOutlined />}
            checked={record.status === 1}
            loading={statusPending}
            onChange={(checked) => {
              if (!checked && record.children?.length) {
                modal.confirm({
                  title: intl.formatMessage({
                    id: 'pages.common.action.confirm',
                  }),
                  content: intl.formatMessage({
                    id: 'pages.system.resource.disableChildren.confirm',
                  }),
                  onOk: () => updateStatusRun({ id: record.id, status: 0 }),
                });
              } else {
                updateStatusRun({ id: record.id, status: checked ? 1 : 0 });
              }
            }}
          />
        );
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.common.action.columnLabel' }),
      valueType: 'option',
      key: 'option',
      onHeaderCell: () => ({ style: { whiteSpace: 'nowrap' as const } }),
      onCell: () => ({ style: { whiteSpace: 'nowrap' as const } }),
      render: (_, record) => (
        <Space size="middle">
          {canAccess('sys:org:update') && (
            <OrgFormDrawer
              record={record}
              trigger={
                <a>
                  <EditOutlined style={{ marginRight: 4 }} />
                  {intl.formatMessage({ id: 'pages.common.action.edit' })}
                </a>
              }
              onSuccess={() => actionRef.current?.reload()}
            />
          )}
          {canAccess('sys:org:delete') && (
            <Popconfirm
              title={intl.formatMessage({
                id: 'pages.common.action.confirmDelete',
              })}
              description={
                record.children?.length
                  ? intl.formatMessage({
                      id: 'pages.system.org.action.deleteWithChildren',
                    })
                  : intl.formatMessage(
                      { id: 'pages.common.feedback.delete.confirm' },
                      { name: record.orgName },
                    )
              }
              onConfirm={() => deleteRun(record.id)}
              okText={intl.formatMessage({ id: 'pages.common.action.ok' })}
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
          {canAccess('sys:org:create') && (
            <OrgFormDrawer
              parentCode={record.orgCode}
              trigger={
                <a>
                  <PlusCircleOutlined style={{ marginRight: 4 }} />
                  {intl.formatMessage({
                    id: 'pages.system.org.action.addChild',
                  })}
                </a>
              }
              onSuccess={() => actionRef.current?.reloadAndRest?.()}
            />
          )}
        </Space>
      ),
    },
  ];

  return (
    <PageContainer>
      <ProTable<API.SysOrgVO & { children?: any[] }>
        actionRef={actionRef}
        rowKey="id"
        search={false}
        pagination={false}
        rowSelection={{ checkStrictly: true }}
        tableAlertOptionRender={({ selectedRowKeys, onCleanSelected }) => (
          <Space size={16}>
            {canAccess('sys:org:batch-delete') && (
              <a
                onClick={() => {
                  modal.confirm({
                    title: intl.formatMessage({
                      id: 'pages.common.action.confirmDelete',
                    }),
                    content: intl.formatMessage(
                      { id: 'pages.common.feedback.batchDelete.confirm' },
                      { count: selectedRowKeys.length },
                    ),
                    okText: intl.formatMessage({
                      id: 'pages.common.action.ok',
                    }),
                    okType: 'danger',
                    cancelText: intl.formatMessage({
                      id: 'pages.common.action.cancel',
                    }),
                    onOk: () => batchDeleteRun(selectedRowKeys),
                  });
                }}
                style={{ color: token.colorError }}
              >
                <DeleteOutlined />{' '}
                {intl.formatMessage({ id: 'pages.common.action.batchDelete' })}
                {batchDeletePending && '...'}
              </a>
            )}
            <a onClick={onCleanSelected}>
              {intl.formatMessage({ id: 'pages.common.action.clearSelection' })}
            </a>
          </Space>
        )}
        toolBarRender={() =>
          [
            canAccess('sys:org:create') && (
              <OrgFormDrawer
                key="create"
                onSuccess={() => actionRef.current?.reloadAndRest?.()}
              />
            ),
          ].filter(Boolean) as React.ReactNode[]
        }
        request={handleRequest}
        columns={columns}
        scroll={{ x: 'max-content' }}
        cardBordered
        style={{ borderRadius: 8, overflow: 'hidden' }}
      />
    </PageContainer>
  );
};

export default OrgList;
