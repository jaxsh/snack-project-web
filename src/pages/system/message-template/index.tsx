import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { Tag } from 'antd';
import React, { useRef } from 'react';
import { CrudTable } from '@/components';
import type { CrudTableRef } from '@/components/CrudTable/types';
import {
  deleteMessageTemplates,
  queryMessageTemplates,
} from '@/services/system/message-template';
import MessageTemplateFormDrawer from './components/MessageTemplateFormDrawer';

const MessageTemplateList: React.FC = () => {
  const tableRef = useRef<CrudTableRef>(null);
  const intl = useIntl();

  const typeColorMap: Record<string, string> = {
    MAIL: 'blue',
    SMS: 'green',
    SITE: 'purple',
  };

  const columns: ProColumns<API.SysMessageTemplateVO>[] = [
    {
      title: intl.formatMessage({
        id: 'pages.system.messageTemplate.fields.templateCode',
      }),
      dataIndex: 'templateCode',
      key: 'templateCode',
      ellipsis: true,
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.messageTemplate.fields.templateName',
      }),
      dataIndex: 'templateName',
      key: 'templateName',
      ellipsis: true,
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.messageTemplate.fields.templateType',
      }),
      dataIndex: 'templateType',
      key: 'templateType',
      valueType: 'select',
      valueEnum: {
        MAIL: {
          text: intl.formatMessage({
            id: 'pages.system.messageTemplate.fields.templateType.mail',
          }),
        },
        SMS: {
          text: intl.formatMessage({
            id: 'pages.system.messageTemplate.fields.templateType.sms',
          }),
        },
        SITE: {
          text: intl.formatMessage({
            id: 'pages.system.messageTemplate.fields.templateType.site',
          }),
        },
      },
      render: (_, record) => (
        <Tag color={typeColorMap[record.templateType] ?? 'default'}>
          {record.templateTypeLabel ?? record.templateType}
        </Tag>
      ),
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
        const isEnabled = record.status === 1;
        return (
          <Tag color={isEnabled ? 'success' : 'error'}>
            {record.statusLabel ||
              intl.formatMessage({
                id: isEnabled
                  ? 'pages.common.dict.status.enabled'
                  : 'pages.common.dict.status.disabled',
              })}
          </Tag>
        );
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.common.fields.createTime' }),
      dataIndex: 'createTime',
      key: 'createTime',
      valueType: 'dateTime',
      search: false,
    },
  ];

  return (
    <PageContainer>
      <CrudTable<API.SysMessageTemplateVO>
        ref={tableRef}
        columns={columns}
        queryFn={queryMessageTemplates}
        likeFields={['templateCode', 'templateName']}
        defaultOrderBy={[{ field: 'createTime', direction: 'desc' }]}
        permissions={{
          create: 'sys:message-template:create',
          batchDelete: 'sys:message-template:batch-delete',
        }}
        createForm={(onSuccess) => (
          <MessageTemplateFormDrawer onSuccess={onSuccess} />
        )}
        batchDeleteFn={deleteMessageTemplates}
        operations={{
          edit: {
            permission: 'sys:message-template:update',
            render: (record, reload) => (
              <MessageTemplateFormDrawer record={record} onSuccess={reload} />
            ),
          },
          delete: {
            permission: 'sys:message-template:delete',
            fn: (id) => deleteMessageTemplates(String(id)),
            nameFn: (record) => record.templateName ?? '',
          },
        }}
      />
    </PageContainer>
  );
};

export default MessageTemplateList;
