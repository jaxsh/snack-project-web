import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer } from '@ant-design/pro-components';
import { useAccess, useIntl } from '@umijs/max';
import { Tag } from 'antd';
import React, { useCallback, useMemo } from 'react';
import { UAParser } from 'ua-parser-js';
import CrudTable from '@/components/CrudTable';
import UserDetailDrawer from '@/pages/system/user/components/UserDetailDrawer';
import { queryLoginLogs } from '@/services/system/loginLog';

const LoginLogPage: React.FC = () => {
  const intl = useIntl();
  const { canAccess } = useAccess();

  const actionValueEnum = useMemo(
    () => ({
      LOGIN_SUCCESS: {
        text: intl.formatMessage({
          id: 'pages.system.loginLog.dict.action.LOGIN_SUCCESS',
        }),
        status: 'Success',
      },
      LOGIN_FAILURE: {
        text: intl.formatMessage({
          id: 'pages.system.loginLog.dict.action.LOGIN_FAILURE',
        }),
        status: 'Error',
      },
      LOGOUT: {
        text: intl.formatMessage({
          id: 'pages.system.loginLog.dict.action.LOGOUT',
        }),
        status: 'Default',
      },
    }),
    [intl],
  );

  const queryFn = useCallback((params: any) => {
    const where = { ...params.where };
    if (Array.isArray(where.createTime?._eq)) {
      const [start, end] = where.createTime._eq as any[];
      where.createTime = {
        _between: [
          start?.format?.('YYYY-MM-DD HH:mm:ss') ?? start,
          end?.format?.('YYYY-MM-DD HH:mm:ss') ?? end,
        ],
      };
    }
    return queryLoginLogs({ ...params, where });
  }, []);

  const columns: ProColumns<API.SysLoginLogVO>[] = [
    {
      dataIndex: 'username',
      title: intl.formatMessage({
        id: 'pages.system.loginLog.fields.username',
      }),
      render: (_, record) => {
        const text = <span>{record.username}</span>;
        return canAccess('sys:user:detail') ? (
          <UserDetailDrawer
            record={{ username: record.username } as API.SysUserVO}
            trigger={<a onClick={(e) => e.stopPropagation()}>{text}</a>}
          />
        ) : (
          text
        );
      },
    },
    {
      dataIndex: 'action',
      title: intl.formatMessage({ id: 'pages.system.loginLog.fields.action' }),
      valueType: 'select',
      valueEnum: actionValueEnum,
      render: (_, record) => {
        const colorMap: Record<string, string> = {
          LOGIN_SUCCESS: 'success',
          LOGIN_FAILURE: 'error',
          LOGOUT: 'default',
        };
        const config =
          actionValueEnum[record.action as keyof typeof actionValueEnum];
        return (
          <Tag color={colorMap[record.action] ?? 'default'}>
            {config?.text ?? record.action}
          </Tag>
        );
      },
    },
    {
      dataIndex: 'failureReason',
      title: intl.formatMessage({
        id: 'pages.system.loginLog.fields.failureReason',
      }),
      search: false,
      ellipsis: true,
    },
    {
      dataIndex: 'ipAddress',
      title: intl.formatMessage({
        id: 'pages.system.loginLog.fields.ipAddress',
      }),
      search: false,
    },
    {
      dataIndex: 'userAgent',
      title: intl.formatMessage({
        id: 'pages.system.loginLog.fields.userAgent',
      }),
      search: false,
      ellipsis: true,
      render: (_, record) => {
        if (!record.userAgent) return '-';
        const { browser, os } = new UAParser(record.userAgent).getResult();
        const browserStr = [browser.name, browser.version]
          .filter(Boolean)
          .join(' ');
        const osStr = [os.name, os.version].filter(Boolean).join(' ');
        return (
          [browserStr, osStr].filter(Boolean).join(' / ') || record.userAgent
        );
      },
    },
    {
      dataIndex: 'sessionId',
      title: intl.formatMessage({
        id: 'pages.system.loginLog.fields.sessionId',
      }),
      search: false,
      render: (_, record) =>
        record.sessionId ? `${record.sessionId.slice(0, 8)}...` : '-',
    },
    {
      dataIndex: 'createTime',
      title: intl.formatMessage({ id: 'pages.common.fields.createTime' }),
      valueType: 'dateTime',
      search: false,
    },
    {
      dataIndex: 'createTime',
      title: intl.formatMessage({ id: 'pages.common.fields.createTime' }),
      valueType: 'dateTimeRange',
      hideInTable: true,
      fieldProps: { showTime: true },
    },
  ];

  return (
    <PageContainer>
      <CrudTable<API.SysLoginLogVO>
        columns={columns}
        queryFn={queryFn}
        likeFields={['username']}
        defaultOrderBy={[{ field: 'createTime', direction: 'desc' }]}
      />
    </PageContainer>
  );
};

export default LoginLogPage;
