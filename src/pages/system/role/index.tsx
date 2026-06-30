import {
  CheckOutlined,
  CloseOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer } from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { useAccess, useIntl } from '@umijs/max';
import { App, Switch, Tag } from 'antd';
import React, { useRef, useState } from 'react';
import { CrudTable } from '@/components';
import type { CrudTableRef } from '@/components/CrudTable/types';
import { deleteRoles, queryRoles, updateRole } from '@/services/system/role';
import ResourceAssignDrawer from './components/ResourceAssignDrawer';
import RoleFormDrawer from './components/RoleFormDrawer';

const RoleList: React.FC = () => {
  const tableRef = useRef<CrudTableRef>(null);
  const intl = useIntl();
  const { canAccess } = useAccess();
  const { message } = App.useApp();

  const [statusLoadingId, setStatusLoadingId] = useState<number | null>(null);

  const { mutate: updateStatusRun } = useMutation({
    mutationFn: ({
      id,
      status,
      roleCode,
    }: {
      id: number;
      status: number;
      roleCode: string;
    }) => updateRole(id, { status, roleCode } as API.SysRoleDTO),
    onMutate: ({ id }) => setStatusLoadingId(id),
    onSettled: () => setStatusLoadingId(null),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({ id: 'pages.common.feedback.save.success' }),
      );
      tableRef.current?.reload();
    },
  });

  const statusValueEnum = {
    0: {
      text: intl.formatMessage({ id: 'pages.common.dict.status.disabled' }),
      status: 'Error',
    },
    1: {
      text: intl.formatMessage({ id: 'pages.common.dict.status.enabled' }),
      status: 'Success',
    },
  };

  const columns: ProColumns<API.SysRoleVO>[] = [
    {
      title: intl.formatMessage({ id: 'pages.system.role.fields.roleName' }),
      dataIndex: 'roleName',
      key: 'roleName',
      formItemProps: {
        rules: [
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.role.fields.roleName',
                }),
              },
            ),
          },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.role.fields.roleCode' }),
      dataIndex: 'roleCode',
      key: 'roleCode',
      copyable: true,
      formItemProps: {
        rules: [
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.role.fields.roleCode',
                }),
              },
            ),
          },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.role.fields.roleDesc' }),
      dataIndex: 'roleDesc',
      key: 'roleDesc',
      search: false,
      ellipsis: true,
      valueType: 'textarea',
    },
    {
      title: intl.formatMessage({ id: 'pages.system.role.fields.status' }),
      dataIndex: 'status',
      key: 'status',
      valueType: 'select',
      valueEnum: statusValueEnum,
      render: (_, record) => {
        if (!canAccess('sys:role:status')) {
          const isEnabled = record.status === 1;
          return (
            <Tag color={isEnabled ? 'success' : 'error'}>
              {record.statusLabel ||
                (isEnabled
                  ? intl.formatMessage({
                      id: 'pages.common.dict.status.enabled',
                    })
                  : intl.formatMessage({
                      id: 'pages.common.dict.status.disabled',
                    }))}
            </Tag>
          );
        }
        return (
          <Switch
            size="small"
            checkedChildren={<CheckOutlined />}
            unCheckedChildren={<CloseOutlined />}
            checked={record.status === 1}
            loading={statusLoadingId === record.id}
            onChange={(checked) =>
              updateStatusRun({
                id: record.id,
                status: checked ? 1 : 0,
                roleCode: record.roleCode ?? '',
              })
            }
          />
        );
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.common.fields.createTime' }),
      dataIndex: 'createTime',
      key: 'createTime',
      valueType: 'dateTime',
      search: false,
      hideInForm: true,
    },
  ];

  return (
    <PageContainer>
      <CrudTable<API.SysRoleVO>
        ref={tableRef}
        columns={columns}
        queryFn={queryRoles}
        likeFields={['roleName', 'roleCode']}
        defaultOrderBy={[{ field: 'createTime', direction: 'desc' }]}
        permissions={{
          create: 'sys:role:create',
          batchDelete: 'sys:role:batch-delete',
        }}
        createForm={(onSuccess) => (
          <RoleFormDrawer columns={columns} onSuccess={onSuccess} />
        )}
        batchDeleteFn={deleteRoles}
        operations={{
          edit: {
            permission: 'sys:role:update',
            render: (record, reload) => (
              <RoleFormDrawer
                columns={columns}
                record={record}
                onSuccess={reload}
              />
            ),
          },
          delete: {
            permission: 'sys:role:delete',
            fn: deleteRoles,
            nameFn: (record) => record.roleName ?? '',
          },
          inline: [
            {
              key: 'assign',
              permission: 'sys:role:assign',
              render: (record) => (
                <ResourceAssignDrawer
                  trigger={
                    <a>
                      <SafetyCertificateOutlined style={{ marginRight: 4 }} />
                      {intl.formatMessage({
                        id: 'pages.system.role.action.assignResources',
                      })}
                    </a>
                  }
                  record={record}
                />
              ),
            },
          ],
        }}
      />
    </PageContainer>
  );
};

export default RoleList;
