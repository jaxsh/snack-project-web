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
import { App, Button, Descriptions } from 'antd';
import type { FC } from 'react';
import { CrudDrawerForm } from '@/components';
import { createUser, updateUser } from '@/services/system/user';

interface Props {
  columns: ProColumns<API.SysUserVO>[];
  onSuccess: () => void;
  record?: API.SysUserVO;
}

const UserFormDrawer: FC<Props> = ({ columns, onSuccess, record }) => {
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
    if (record && col.dataIndex === 'username') {
      return {
        ...col,
        fieldProps: { disabled: true },
        formItemProps: undefined,
      };
    }
    return col;
  }) as ProFormColumnsType<API.SysUserVO>[];

  const initialValues = record
    ? {
        username: record.username,
        realName: record.realName,
        nickname: record.nickname,
        gender: String(record.gender ?? 0),
        birthday: record.birthday,
        mobile: record.mobile,
        email: record.email,
        status: (record.status ?? 1) === 1,
        expireDate: record.expireDate,
        remark: record.remark,
        roleCodes: record.roleCodes,
        orgCodes: record.orgCodes,
      }
    : { gender: '0', status: true };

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
          await updateUser(record.id, {
            ...values,
            gender: Number(values.gender ?? 0),
            status: values.status ? 1 : 0,
            birthday: values.birthday || null,
            remark: values.remark || null,
            expireDate: values.expireDate || null,
          } as API.SysUserDTO);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.update.success' }),
          );
        } else {
          await createUser({
            ...values,
            gender: Number(values.gender ?? 0),
            status: values.status ? 1 : 0,
            birthday: values.birthday || null,
            remark: values.remark || null,
            expireDate: values.expireDate || null,
          } as API.SysUserDTO);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.create.success' }),
          );
        }
      }}
      onSuccess={onSuccess}
    >
      <BetaSchemaForm<API.SysUserVO> layoutType="Embed" columns={formColumns} />
      {record?.oauthVO && (
        <Descriptions
          title={intl.formatMessage({
            id: 'pages.system.user.text.authInfoTitle',
          })}
          column={1}
          size="small"
          style={{ marginTop: 8 }}
        >
          <Descriptions.Item
            label={intl.formatMessage({
              id: 'pages.system.user.fields.locked',
            })}
          >
            {record.oauthVO.lockedLabel ?? '-'}
          </Descriptions.Item>
          <Descriptions.Item
            label={intl.formatMessage({
              id: 'pages.system.user.fields.initialPassword',
            })}
          >
            {record.oauthVO.initialPasswordLabel ?? '-'}
          </Descriptions.Item>
          <Descriptions.Item
            label={intl.formatMessage({
              id: 'pages.system.user.fields.mfaEnabled',
            })}
          >
            {record.oauthVO.mfaEnabled === 1
              ? intl.formatMessage({ id: 'pages.common.dict.yesNo.yes' })
              : intl.formatMessage({ id: 'pages.common.dict.yesNo.no' })}
          </Descriptions.Item>
        </Descriptions>
      )}
    </CrudDrawerForm>
  );
};

export default UserFormDrawer;
