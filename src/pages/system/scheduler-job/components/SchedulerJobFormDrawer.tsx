import {
  CheckOutlined,
  CloseOutlined,
  EditOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type {
  ProColumns,
  ProFormColumnsType,
} from '@ant-design/pro-components';
import { BetaSchemaForm } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { App, Button } from 'antd';
import type { FC } from 'react';
import { CrudDrawerForm } from '@/components';
import {
  createSchedulerJob,
  updateSchedulerJob,
} from '@/services/system/scheduler-job';

interface Props {
  columns: ProColumns<API.SysSchedulerJobVO>[];
  onSuccess: () => void;
  record?: API.SysSchedulerJobVO;
}

const SchedulerJobFormDrawer: FC<Props> = ({ columns, onSuccess, record }) => {
  const { message } = App.useApp();
  const intl = useIntl();
  const isEdit = record !== undefined;

  const formColumns = columns.map((col) => {
    if (col.dataIndex === 'status') {
      return {
        ...col,
        valueType: 'switch' as const,
        fieldProps: {
          checkedChildren: <CheckOutlined />,
          unCheckedChildren: <CloseOutlined />,
        },
      };
    }
    if (col.dataIndex === 'jobData') {
      return { ...col, valueType: 'code' as const };
    }
    if (
      record &&
      (col.dataIndex === 'jobName' || col.dataIndex === 'jobClassName')
    ) {
      return { ...col, fieldProps: { disabled: true } };
    }
    return col;
  }) as ProFormColumnsType<API.SysSchedulerJobVO>[];

  const initialValues = record
    ? {
        jobName: record.jobName,
        jobClassName: record.jobClassName,
        cronExpression: record.cronExpression,
        jobData: record.jobData,
        status: (record.status ?? 1) === 1,
        description: record.description,
      }
    : { status: true };

  const trigger = isEdit ? (
    <a>
      <EditOutlined style={{ marginRight: 4 }} />
      {intl.formatMessage({ id: 'pages.common.action.edit' })}
    </a>
  ) : (
    <Button type="primary" icon={<PlusOutlined />}>
      {intl.formatMessage({ id: 'pages.common.action.create' })}
    </Button>
  );

  return (
    <CrudDrawerForm
      title={intl.formatMessage({
        id: isEdit ? 'pages.common.action.edit' : 'pages.common.action.create',
      })}
      trigger={trigger}
      initialValues={initialValues}
      onFinish={async (values) => {
        if (record) {
          await updateSchedulerJob(record.id, {
            ...values,
            status: values.status ? 1 : 0,
          } as API.SysSchedulerJobDTO);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.update.success' }),
          );
        } else {
          await createSchedulerJob({
            ...values,
            status: values.status ? 1 : 0,
          } as API.SysSchedulerJobDTO);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.create.success' }),
          );
        }
      }}
      onSuccess={onSuccess}
    >
      <BetaSchemaForm<API.SysSchedulerJobVO>
        layoutType="Embed"
        columns={formColumns}
      />
    </CrudDrawerForm>
  );
};

export default SchedulerJobFormDrawer;
