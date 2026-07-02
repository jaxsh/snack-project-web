import type { ProColumns } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { Drawer, Tag } from 'antd';
import React, { cloneElement, useState } from 'react';
import { CrudTable } from '@/components';
import { deleteDictData, queryDictData } from '@/services/system/dict';
import DictDataFormDrawer from './DictDataFormDrawer';

interface Props {
  record: API.SysDictTypeVO;
  trigger: React.ReactElement<any>;
}

const DictDataDrawer: React.FC<Props> = ({ record, trigger }) => {
  const [open, setOpen] = useState(false);
  const intl = useIntl();

  const columns: ProColumns<API.SysDictDataVO>[] = [
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.dictLabel' }),
      dataIndex: 'dictLabel',
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.dictValue' }),
      dataIndex: 'dictValue',
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.isDefault' }),
      dataIndex: 'isDefault',
      search: false,
      render: (_, row) => {
        const isYes = row.isDefault === 1 || row.isDefault === true;
        return (
          <Tag color={isYes ? 'blue' : 'default'}>
            {row.isDefaultLabel ||
              intl.formatMessage({
                id: isYes
                  ? 'pages.common.dict.yesNo.yes'
                  : 'pages.common.dict.yesNo.no',
              })}
          </Tag>
        );
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.common.fields.status' }),
      dataIndex: 'status',
      search: false,
      render: (_, row) => {
        const isEnabled = row.status === 1;
        return (
          <Tag color={isEnabled ? 'success' : 'error'}>
            {row.statusLabel ||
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
      title: intl.formatMessage({ id: 'pages.system.dict.fields.cssClass' }),
      dataIndex: 'cssClass',
      search: false,
      ellipsis: true,
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.remark' }),
      dataIndex: 'remark',
      search: false,
      ellipsis: true,
    },
  ];

  const title = intl.formatMessage(
    { id: 'pages.system.dict.data.drawerTitle' },
    { dictName: record.dictName },
  );

  return (
    <>
      {cloneElement(trigger, { onClick: () => setOpen(true) })}
      <Drawer
        title={title}
        size="large"
        open={open}
        onClose={() => setOpen(false)}
        destroyOnHidden
      >
        {open && (
          <CrudTable<API.SysDictDataVO>
            columns={columns}
            queryFn={queryDictData}
            fixedWhere={{ dictType: { _eq: record.dictType } }}
            likeFields={['dictLabel', 'dictValue']}
            defaultOrderBy={[{ field: 'sortOrder', direction: 'asc' }]}
            permissions={{
              create: 'sys:dict-data:create',
              batchDelete: 'sys:dict-data:batch-delete',
            }}
            createForm={(onSuccess) => (
              <DictDataFormDrawer
                dictType={record.dictType}
                onSuccess={onSuccess}
              />
            )}
            batchDeleteFn={deleteDictData}
            operations={{
              edit: {
                permission: 'sys:dict-data:update',
                render: (r, reload) => (
                  <DictDataFormDrawer
                    dictType={record.dictType}
                    record={r}
                    onSuccess={reload}
                  />
                ),
              },
              delete: {
                permission: 'sys:dict-data:delete',
                fn: (id) => deleteDictData(id),
                nameFn: (r) => r.dictLabel,
              },
            }}
          />
        )}
      </Drawer>
    </>
  );
};

export default DictDataDrawer;
