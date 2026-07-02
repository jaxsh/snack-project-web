import {
  CheckOutlined,
  CloseOutlined,
  KeyOutlined,
  LockOutlined,
  LogoutOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer } from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { useAccess, useIntl } from '@umijs/max';
import { App, Space, Switch, Tag } from 'antd';
import React, { useRef, useState } from 'react';
import { CrudTable } from '@/components';
import type { CrudTableRef } from '@/components/CrudTable/types';
import { getOrgTree } from '@/services/system/org';
import { getAllRoles } from '@/services/system/role';
import {
  deleteUsers,
  queryUsers,
  revokeUserSession,
  unlockUser,
  updateUser,
} from '@/services/system/user';
import ResetPasswordForm from './components/ResetPasswordForm';
import UserDetailDrawer from './components/UserDetailDrawer';
import UserFormDrawer from './components/UserFormDrawer';

const UserList: React.FC = () => {
  const tableRef = useRef<CrudTableRef>(null);
  const { message, modal } = App.useApp();
  const intl = useIntl();
  const { canAccess } = useAccess();

  const [resetPasswordOpen, setResetPasswordOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<API.SysUserVO | null>(
    null,
  );
  const [statusLoadingId, setStatusLoadingId] = useState<number | null>(null);

  const { mutate: updateStatusRun } = useMutation({
    mutationFn: ({ id, status }: { id: number; status: number }) =>
      updateUser(id, { status } as API.SysUserDTO),
    onMutate: ({ id }) => setStatusLoadingId(id),
    onSettled: () => setStatusLoadingId(null),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({ id: 'pages.common.feedback.save.success' }),
      );
      tableRef.current?.reload();
    },
  });

  const { mutate: unlockRun } = useMutation({
    mutationFn: (id: number) => unlockUser(id),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({ id: 'pages.system.user.feedback.unlock.success' }),
      );
      tableRef.current?.reload();
    },
  });

  const { mutate: revokeRun } = useMutation({
    mutationFn: (id: number) => revokeUserSession(id),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({ id: 'pages.system.user.feedback.revoke.success' }),
      );
      tableRef.current?.reload();
    },
  });

  const { mutate: resetMfaRun } = useMutation({
    mutationFn: (id: number) =>
      updateUser(id, { mfaEnabled: 0 } as API.SysUserDTO),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({
          id: 'pages.system.user.feedback.resetMfa.success',
        }),
      );
      tableRef.current?.reload();
    },
  });

  const columns: ProColumns<API.SysUserVO>[] = [
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.username' }),
      dataIndex: 'username',
      key: 'username',
      hideInTable: true,
      formItemProps: {
        rules: [
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.user.fields.username',
                }),
              },
            ),
          },
          {
            min: 2,
            max: 64,
            message: intl.formatMessage(
              { id: 'pages.common.validation.rangeLength' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.user.fields.username',
                }),
                min: 2,
                max: 64,
              },
            ),
          },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.username' }),
      dataIndex: 'avatar',
      key: 'avatar',
      valueType: 'avatar',
      search: false,
      hideInForm: true,
      fieldProps: {
        size: 'large',
      },
      renderText: (text) =>
        text ||
        'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png',
      render: (dom, record) => {
        const content = (
          <Space size={8}>
            {dom}
            <span>{record.username}</span>
          </Space>
        );
        return canAccess('sys:user:detail') ? (
          <UserDetailDrawer
            record={record}
            trigger={<a onClick={(e) => e.stopPropagation()}>{content}</a>}
          />
        ) : (
          content
        );
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.realName' }),
      dataIndex: 'realName',
      key: 'realName',
      formItemProps: {
        rules: [
          {
            max: 50,
            message: intl.formatMessage(
              { id: 'pages.common.validation.maxLength' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.user.fields.realName',
                }),
                max: 50,
              },
            ),
          },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.nickname' }),
      dataIndex: 'nickname',
      key: 'nickname',
      hideInTable: true,
      search: false,
      formItemProps: {
        rules: [
          {
            max: 50,
            message: intl.formatMessage(
              { id: 'pages.common.validation.maxLength' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.user.fields.nickname',
                }),
                max: 50,
              },
            ),
          },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.gender' }),
      dataIndex: 'gender',
      key: 'gender',
      hideInTable: true,
      search: false,
      valueType: 'select',
      valueEnum: {
        '0': intl.formatMessage({ id: 'pages.common.dict.gender.unknown' }),
        '1': intl.formatMessage({ id: 'pages.common.dict.gender.male' }),
        '2': intl.formatMessage({ id: 'pages.common.dict.gender.female' }),
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.birthday' }),
      dataIndex: 'birthday',
      key: 'birthday',
      valueType: 'date',
      search: false,
      sorter: true,
      hideInTable: true,
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.mobile' }),
      dataIndex: 'mobile',
      key: 'mobile',
      hideInTable: true,
      formItemProps: {
        rules: [
          {
            pattern: /^1[3-9]\d{9}$/,
            message: intl.formatMessage(
              { id: 'pages.common.validation.invalid' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.user.fields.mobile',
                }),
              },
            ),
          },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.email' }),
      dataIndex: 'email',
      key: 'email',
      hideInTable: true,
      formItemProps: {
        rules: [
          {
            type: 'email',
            message: intl.formatMessage(
              { id: 'pages.common.validation.invalid' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.user.fields.email',
                }),
              },
            ),
          },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.common.fields.status' }),
      dataIndex: 'status',
      key: 'status',
      valueType: 'select',
      valueEnum: {
        0: {
          text: intl.formatMessage({ id: 'pages.common.dict.status.disabled' }),
          status: 'Error',
        },
        1: {
          text: intl.formatMessage({ id: 'pages.common.dict.status.enabled' }),
          status: 'Success',
        },
      },
      render: (_, record) => {
        if (!canAccess('sys:user:status')) {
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
              updateStatusRun({ id: record.id, status: checked ? 1 : 0 })
            }
          />
        );
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.expireDate' }),
      dataIndex: 'expireDate',
      key: 'expireDate',
      valueType: 'date',
      search: false,
      hideInTable: true,
      fieldProps: { allowClear: true },
      tooltip: intl.formatMessage({
        id: 'pages.system.user.fields.expireDateTip',
      }),
    },
    {
      title: intl.formatMessage({ id: 'pages.common.fields.remark' }),
      dataIndex: 'remark',
      key: 'remark',
      valueType: 'textarea',
      search: false,
      hideInTable: true,
      formItemProps: {
        rules: [
          {
            max: 500,
            message: intl.formatMessage(
              { id: 'pages.common.validation.maxLength' },
              {
                field: intl.formatMessage({ id: 'pages.common.fields.remark' }),
                max: 500,
              },
            ),
          },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.roleCodes' }),
      dataIndex: 'roleCodes',
      key: 'roleCodes',
      valueType: 'select',
      search: false,
      hideInTable: true,
      fieldProps: {
        mode: 'multiple',
        optionFilterProp: 'label',
        optionRender: (option: any) => (
          <span style={{ fontWeight: 'normal' }}>
            {option.label}
            {option.data.status === 0 && (
              <Tag style={{ marginLeft: 6 }}>
                {intl.formatMessage({
                  id: 'pages.common.dict.status.disabled',
                })}
              </Tag>
            )}
          </span>
        ),
      },
      request: async () => {
        const res = await getAllRoles();
        return (
          res.data?.records?.map((r) => ({
            label: r.roleName,
            value: r.roleCode,
            status: r.status ?? 1,
          })) ?? []
        );
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.user.fields.orgCodes' }),
      dataIndex: 'orgCodes',
      key: 'orgCodes',
      valueType: 'treeSelect',
      search: false,
      hideInTable: true,
      fieldProps: {
        multiple: true,
        treeNodeFilterProp: 'label',
        treeNodeLabelProp: 'label',
      },
      request: async () => {
        const disabledLabel = intl.formatMessage({
          id: 'pages.common.dict.status.disabled',
        });
        const convert = (nodes: API.TreeNode<API.SysOrgVO>[]): any[] =>
          nodes.map((node) => {
            const displayName = node.data.levelName || node.data.orgName;
            return {
              label: displayName,
              title:
                node.data.status === 0 ? (
                  <span>
                    {displayName}
                    <Tag style={{ marginLeft: 6 }}>{disabledLabel}</Tag>
                  </span>
                ) : (
                  displayName
                ),
              value: node.data.orgCode,
              children:
                node.children.length > 0 ? convert(node.children) : undefined,
            };
          });
        const res = await getOrgTree();
        return convert(res.data || []);
      },
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.user.fields.lastActiveTime',
      }),
      dataIndex: ['sessions', 0, 'lastRequest'],
      key: 'lastActiveTime',
      valueType: 'dateTime',
      search: false,
      hideInForm: true,
    },
  ];

  return (
    <PageContainer>
      <CrudTable<API.SysUserVO>
        ref={tableRef}
        columns={columns}
        queryFn={queryUsers}
        likeFields={['username', 'realName', 'nickname', 'mobile', 'email']}
        defaultOrderBy={[{ field: 'createTime', direction: 'desc' }]}
        permissions={{
          create: 'sys:user:create',
          batchDelete: 'sys:user:batch-delete',
        }}
        createForm={(onSuccess) => (
          <UserFormDrawer columns={columns} onSuccess={onSuccess} />
        )}
        batchDeleteFn={deleteUsers}
        operations={{
          edit: {
            permission: 'sys:user:update',
            render: (record, reload) => (
              <UserFormDrawer
                columns={columns}
                record={record}
                onSuccess={reload}
              />
            ),
          },
          delete: {
            permission: 'sys:user:delete',
            fn: deleteUsers,
            nameFn: (record) => record.username ?? '',
          },
          dropdown: [
            {
              key: 'resetPassword',
              permission: 'sys:user:reset-password',
              label: intl.formatMessage({
                id: 'pages.system.user.action.resetPassword',
              }),
              icon: <KeyOutlined />,
              onClick: (record) => {
                setCurrentRecord(record);
                setResetPasswordOpen(true);
              },
            },
            {
              key: 'unlock',
              permission: 'sys:user:unlock',
              label: intl.formatMessage({
                id: 'pages.system.user.action.unlock',
              }),
              icon: <UnlockOutlined />,
              onClick: (record) => unlockRun(record.id),
            },
            {
              key: 'resetMfa',
              permission: 'sys:user:reset-mfa',
              label: intl.formatMessage({
                id: 'pages.system.user.action.resetMfa',
              }),
              icon: <LockOutlined />,
              onClick: (record) => {
                modal.confirm({
                  title: intl.formatMessage({
                    id: 'pages.system.user.action.resetMfa',
                  }),
                  content: intl.formatMessage(
                    { id: 'pages.system.user.text.resetMfaConfirm' },
                    { name: record.username },
                  ),
                  okText: intl.formatMessage({ id: 'pages.common.action.ok' }),
                  cancelText: intl.formatMessage({
                    id: 'pages.common.action.cancel',
                  }),
                  onOk: () => resetMfaRun(record.id),
                });
              },
            },
            {
              key: 'revokeTokens',
              permission: 'sys:user:revoke-session',
              label: intl.formatMessage({
                id: 'pages.system.user.action.revoke',
              }),
              icon: <LogoutOutlined />,
              danger: true,
              disabled: (record) =>
                !record.sessions || record.sessions.length === 0,
              onClick: (record) => revokeRun(record.id),
            },
          ],
        }}
      />
      {resetPasswordOpen && currentRecord && (
        <ResetPasswordForm
          open={resetPasswordOpen}
          onOpenChange={setResetPasswordOpen}
          record={currentRecord}
        />
      )}
    </PageContainer>
  );
};

export default UserList;
