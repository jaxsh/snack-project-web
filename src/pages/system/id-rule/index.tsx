import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import React, { useRef } from 'react';
import { CrudTable } from '@/components';
import type { CrudTableRef } from '@/components/CrudTable/types';
import { deleteIdRules, queryIdRules } from '@/services/system/idRule';
import IdRuleFormDrawer from './components/IdRuleFormDrawer';

const IdRuleList: React.FC = () => {
  const tableRef = useRef<CrudTableRef>(null);
  const intl = useIntl();

  const columns: ProColumns<API.SysIdRuleVO>[] = [
    {
      title: intl.formatMessage({ id: 'pages.system.idRule.fields.ruleCode' }),
      dataIndex: 'ruleCode',
      width: 160,
    },
    {
      title: intl.formatMessage({ id: 'pages.system.idRule.fields.ruleName' }),
      dataIndex: 'ruleName',
      width: 200,
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.idRule.fields.resetCycle',
      }),
      dataIndex: 'resetCycleLabel',
      search: false,
      width: 120,
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.idRule.fields.description',
      }),
      dataIndex: 'description',
      search: false,
      ellipsis: true,
    },
    {
      title: intl.formatMessage({ id: 'pages.common.fields.createTime' }),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      width: 180,
    },
  ];

  return (
    <PageContainer>
      <CrudTable<API.SysIdRuleVO>
        ref={tableRef}
        columns={columns}
        queryFn={queryIdRules}
        likeFields={['ruleCode', 'ruleName']}
        defaultOrderBy={[{ field: 'createTime', direction: 'desc' }]}
        permissions={{
          create: 'sys:id-rule:create',
          batchDelete: 'sys:id-rule:batch-delete',
        }}
        createForm={(onSuccess) => <IdRuleFormDrawer onSuccess={onSuccess} />}
        batchDeleteFn={deleteIdRules}
        operations={{
          edit: {
            permission: 'sys:id-rule:update',
            render: (record, reload) => (
              <IdRuleFormDrawer record={record} onSuccess={reload} />
            ),
          },
          delete: {
            permission: 'sys:id-rule:delete',
            fn: (id) => deleteIdRules(id),
            nameFn: (record) => record.ruleName,
          },
        }}
      />
    </PageContainer>
  );
};

export default IdRuleList;
