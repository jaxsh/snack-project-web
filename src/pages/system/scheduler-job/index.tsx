import {
  CheckOutlined,
  CloseOutlined,
  HistoryOutlined,
  PlayCircleOutlined,
} from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer } from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { useAccess, useIntl } from '@umijs/max';
import { App, Switch, Tag } from 'antd';
import React, { useRef, useState } from 'react';
import { CrudTable } from '@/components';
import type { CrudTableRef } from '@/components/CrudTable/types';
import {
  deleteSchedulerJobs,
  querySchedulerJobs,
  triggerSchedulerJob,
  updateSchedulerJob,
} from '@/services/system/scheduler-job';
import JobLogDrawer from './components/JobLogDrawer';
import SchedulerJobFormDrawer from './components/SchedulerJobFormDrawer';

const SchedulerJobList: React.FC = () => {
  const tableRef = useRef<CrudTableRef>(null);
  const { message, modal } = App.useApp();
  const intl = useIntl();
  const { canAccess } = useAccess();

  const [logDrawerOpen, setLogDrawerOpen] = useState(false);
  const [currentRecord, setCurrentRecord] =
    useState<API.SysSchedulerJobVO | null>(null);
  const [statusLoadingId, setStatusLoadingId] = useState<number | null>(null);

  const { mutate: updateStatusRun } = useMutation({
    mutationFn: ({ id, status }: { id: number; status: number }) =>
      updateSchedulerJob(id, { status } as API.SysSchedulerJobDTO),
    onMutate: ({ id }) => setStatusLoadingId(id),
    onSettled: () => setStatusLoadingId(null),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({ id: 'pages.common.feedback.save.success' }),
      );
      tableRef.current?.reload();
    },
  });

  const { mutate: triggerRun } = useMutation({
    mutationFn: (id: number) => triggerSchedulerJob(id),
    onSuccess: () => {
      void message.success(
        intl.formatMessage({
          id: 'pages.system.schedulerJob.feedback.trigger.success',
        }),
      );
    },
  });

  const columns: ProColumns<API.SysSchedulerJobVO>[] = [
    {
      title: intl.formatMessage({
        id: 'pages.system.schedulerJob.fields.jobName',
      }),
      dataIndex: 'jobName',
      key: 'jobName',
      formItemProps: {
        rules: [
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.schedulerJob.fields.jobName',
                }),
              },
            ),
          },
          { max: 100 },
        ],
      },
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.schedulerJob.fields.jobClassName',
      }),
      dataIndex: 'jobClassName',
      key: 'jobClassName',
      hideInTable: true,
      formItemProps: {
        rules: [
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.schedulerJob.fields.jobClassName',
                }),
              },
            ),
          },
          { max: 255 },
        ],
      },
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.schedulerJob.fields.cronExpression',
      }),
      dataIndex: 'cronExpression',
      key: 'cronExpression',
      search: false,
      formItemProps: {
        rules: [
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.schedulerJob.fields.cronExpression',
                }),
              },
            ),
          },
          { max: 100 },
        ],
      },
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.schedulerJob.fields.jobData',
      }),
      dataIndex: 'jobData',
      key: 'jobData',
      search: false,
      hideInTable: true,
      valueType: 'jsonCode',
      formItemProps: {
        rules: [
          {
            validator: (_: any, value: string) => {
              if (!value) return Promise.resolve();
              try {
                JSON.parse(value);
                return Promise.resolve();
              } catch {
                return Promise.reject(
                  new Error(
                    intl.formatMessage({ id: 'pages.common.validation.json' }),
                  ),
                );
              }
            },
          },
        ],
      },
    },
    {
      title: intl.formatMessage({
        id: 'pages.common.fields.status',
      }),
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
        if (!canAccess('sys:scheduler-job:status')) {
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
      title: intl.formatMessage({
        id: 'pages.system.schedulerJob.fields.description',
      }),
      dataIndex: 'description',
      key: 'description',
      search: false,
      ellipsis: true,
      valueType: 'textarea',
      formItemProps: { rules: [{ max: 500 }] },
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
      <CrudTable<API.SysSchedulerJobVO>
        ref={tableRef}
        columns={columns}
        queryFn={querySchedulerJobs}
        likeFields={['jobName']}
        defaultOrderBy={[{ field: 'createTime', direction: 'desc' }]}
        permissions={{
          create: 'sys:scheduler-job:create',
          batchDelete: 'sys:scheduler-job:batch-delete',
        }}
        createForm={(onSuccess) => (
          <SchedulerJobFormDrawer columns={columns} onSuccess={onSuccess} />
        )}
        batchDeleteFn={deleteSchedulerJobs}
        operations={{
          edit: {
            permission: 'sys:scheduler-job:update',
            render: (record, reload) => (
              <SchedulerJobFormDrawer
                columns={columns}
                record={record}
                onSuccess={reload}
              />
            ),
          },
          delete: {
            permission: 'sys:scheduler-job:delete',
            fn: deleteSchedulerJobs,
            nameFn: (record) => record.jobName ?? '',
          },
          dropdown: [
            {
              key: 'trigger',
              permission: 'sys:scheduler-job:trigger',
              label: intl.formatMessage({
                id: 'pages.system.schedulerJob.action.trigger',
              }),
              icon: <PlayCircleOutlined />,
              onClick: (record) => {
                modal.confirm({
                  title: intl.formatMessage({
                    id: 'pages.system.schedulerJob.trigger.confirm.title',
                  }),
                  content: intl.formatMessage(
                    {
                      id: 'pages.system.schedulerJob.trigger.confirm.description',
                    },
                    { name: record.jobName },
                  ),
                  okText: intl.formatMessage({ id: 'pages.common.action.ok' }),
                  cancelText: intl.formatMessage({
                    id: 'pages.common.action.cancel',
                  }),
                  onOk: () => triggerRun(record.id),
                });
              },
            },
            {
              key: 'log',
              permission: 'sys:scheduler-job:log',
              label: intl.formatMessage({
                id: 'pages.system.schedulerJob.action.log',
              }),
              icon: <HistoryOutlined />,
              onClick: (record) => {
                setCurrentRecord(record);
                setLogDrawerOpen(true);
              },
            },
          ],
        }}
      />
      {logDrawerOpen && currentRecord && (
        <JobLogDrawer
          open={logDrawerOpen}
          onOpenChange={setLogDrawerOpen}
          record={currentRecord}
        />
      )}
    </PageContainer>
  );
};

export default SchedulerJobList;
