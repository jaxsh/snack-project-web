import type { ProColumns } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { Drawer, Tag, Typography } from 'antd';
import React from 'react';
import { CrudTable } from '@/components';
import { querySchedulerJobLogs } from '@/services/system/scheduler-job';

interface JobLogDrawerProps {
  record: API.SysSchedulerJobVO;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const JobLogDrawer: React.FC<JobLogDrawerProps> = ({
  record,
  open,
  onOpenChange,
}) => {
  const intl = useIntl();

  const columns: ProColumns<API.SysSchedulerJobLogVO>[] = [
    {
      title: intl.formatMessage({
        id: 'pages.system.schedulerJob.log.fields.status',
      }),
      dataIndex: 'status',
      key: 'status',
      valueType: 'select',
      valueEnum: {
        0: {
          text: intl.formatMessage({ id: 'pages.common.dict.status.fail' }),
          status: 'Error',
        },
        1: {
          text: intl.formatMessage({ id: 'pages.common.dict.status.success' }),
          status: 'Success',
        },
      },
      render: (_, logRecord) => {
        if (logRecord.status === 1) {
          return (
            <Tag color="success">
              {intl.formatMessage({ id: 'pages.common.dict.status.success' })}
            </Tag>
          );
        }
        return (
          <Tag color="error">
            {intl.formatMessage({ id: 'pages.common.dict.status.fail' })}
          </Tag>
        );
      },
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.schedulerJob.log.fields.duration',
      }),
      dataIndex: 'duration',
      key: 'duration',
      search: false,
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.schedulerJob.log.fields.createTime',
      }),
      dataIndex: 'createTime',
      key: 'createTime',
      valueType: 'dateTime',
      search: false,
    },
    {
      title: intl.formatMessage({
        id: 'pages.system.schedulerJob.log.fields.errorMessage',
      }),
      dataIndex: 'errorMessage',
      key: 'errorMessage',
      search: false,
      render: (_, logRecord) => {
        if (!logRecord.errorMessage) return '-';
        return (
          <Typography.Paragraph
            copyable
            ellipsis={{
              rows: 1,
              expandable: 'collapsible',
            }}
            style={{
              wordBreak: 'break-all',
              whiteSpace: 'pre-wrap',
              fontFamily: 'monospace',
              fontSize: '11px',
              margin: 0,
            }}
          >
            {logRecord.errorMessage}
          </Typography.Paragraph>
        );
      },
    },
  ];

  return (
    <Drawer
      title={intl.formatMessage(
        { id: 'pages.system.schedulerJob.log.drawerTitle' },
        { jobName: record.jobName },
      )}
      size="large"
      open={open}
      onClose={() => onOpenChange(false)}
    >
      {open && (
        <CrudTable<API.SysSchedulerJobLogVO>
          columns={columns}
          queryFn={querySchedulerJobLogs}
          fixedWhere={{ jobId: { _eq: record.id } }}
          defaultOrderBy={[{ field: 'createTime', direction: 'desc' }]}
          search={false}
        />
      )}
    </Drawer>
  );
};

export default JobLogDrawer;
