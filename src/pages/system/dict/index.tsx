import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { Tag } from 'antd';
import React, { useRef } from 'react';
import { CrudTable } from '@/components';
import type { CrudTableRef } from '@/components/CrudTable/types';
import { deleteDictTypes, queryDictTypes } from '@/services/system/dict';
import DictDataDrawer from './components/DictDataDrawer';
import DictTypeFormDrawer from './components/DictTypeFormDrawer';

const DictPage: React.FC = () => {
  const tableRef = useRef<CrudTableRef>(null);
  const intl = useIntl();

  const columns: ProColumns<API.SysDictTypeVO>[] = [
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.dictName' }),
      dataIndex: 'dictName',
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.dictType' }),
      dataIndex: 'dictType',
    },
    {
      title: intl.formatMessage({ id: 'pages.common.fields.status' }),
      dataIndex: 'status',
      search: false,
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
      title: intl.formatMessage({ id: 'pages.system.dict.fields.sortOrder' }),
      dataIndex: 'sortOrder',
      search: false,
    },
    {
      title: intl.formatMessage({ id: 'pages.common.fields.createTime' }),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
    },
  ];

  return (
    <PageContainer>
      <CrudTable<API.SysDictTypeVO>
        ref={tableRef}
        columns={columns}
        queryFn={queryDictTypes}
        likeFields={['dictName', 'dictType']}
        defaultOrderBy={[{ field: 'sortOrder', direction: 'asc' }]}
        permissions={{
          create: 'sys:dict-type:create',
          batchDelete: 'sys:dict-type:batch-delete',
        }}
        createForm={(onSuccess) => <DictTypeFormDrawer onSuccess={onSuccess} />}
        batchDeleteFn={deleteDictTypes}
        operations={{
          inline: [
            {
              key: 'data',
              permission: 'sys:dict-data:manage',
              render: (record) => (
                <DictDataDrawer
                  record={record}
                  trigger={
                    <a>
                      {intl.formatMessage({
                        id: 'pages.system.dict.action.manageData',
                      })}
                    </a>
                  }
                />
              ),
            },
          ],
          edit: {
            permission: 'sys:dict-type:update',
            render: (record, reload) => (
              <DictTypeFormDrawer record={record} onSuccess={reload} />
            ),
          },
          delete: {
            permission: 'sys:dict-type:delete',
            fn: (id) => deleteDictTypes(id),
            nameFn: (record) => record.dictName,
          },
        }}
      />
    </PageContainer>
  );
};

export default DictPage;
