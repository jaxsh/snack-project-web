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
import { createRole, updateRole } from '@/services/system/role';

interface Props {
  columns: ProColumns<API.SysRoleVO>[];
  onSuccess: () => void;
  record?: API.SysRoleVO;
}

const RoleFormDrawer: FC<Props> = ({ columns, onSuccess, record }) => {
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
    if (record && col.dataIndex === 'roleCode') {
      return {
        ...col,
        fieldProps: { disabled: true },
        formItemProps: undefined,
      };
    }
    return col;
  }) as ProFormColumnsType<API.SysRoleVO>[];

  const initialValues = record
    ? {
        roleName: record.roleName,
        roleCode: record.roleCode,
        roleDesc: record.roleDesc,
        status: (record.status ?? 1) === 1,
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
          await updateRole(record.id, {
            roleName: values.roleName,
            roleCode: record.roleCode,
            roleDesc: values.roleDesc,
            status: values.status ? 1 : 0,
          } as API.SysRoleDTO);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.update.success' }),
          );
        } else {
          await createRole({
            roleName: values.roleName,
            roleCode: values.roleCode,
            roleDesc: values.roleDesc,
            status: values.status ? 1 : 0,
          } as API.SysRoleDTO);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.create.success' }),
          );
        }
      }}
      onSuccess={onSuccess}
    >
      <BetaSchemaForm<API.SysRoleVO> layoutType="Embed" columns={formColumns} />
    </CrudDrawerForm>
  );
};

export default RoleFormDrawer;
