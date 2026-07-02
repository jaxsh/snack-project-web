import {
  CheckOutlined,
  CloseOutlined,
  EditOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { ProFormColumnsType } from '@ant-design/pro-components';
import { BetaSchemaForm } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { App, Button } from 'antd';
import type { FC } from 'react';
import { CrudDrawerForm } from '@/components';
import { createDictType, updateDictType } from '@/services/system/dict';

interface Props {
  onSuccess: () => void;
  record?: API.SysDictTypeVO;
}

const DictTypeFormDrawer: FC<Props> = ({ onSuccess, record }) => {
  const { message } = App.useApp();
  const intl = useIntl();
  const isEdit = record !== undefined;

  const formColumns: ProFormColumnsType<API.SysDictTypeVO>[] = [
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.dictName' }),
      dataIndex: 'dictName',
      valueType: 'text',
      formItemProps: {
        rules: [
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.dict.fields.dictName',
                }),
              },
            ),
          },
          { max: 100 },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.dictType' }),
      dataIndex: 'dictType',
      valueType: 'text',
      fieldProps: isEdit ? { disabled: true } : undefined,
      formItemProps: {
        rules: isEdit
          ? []
          : [
              {
                required: true,
                message: intl.formatMessage(
                  { id: 'pages.common.validation.required' },
                  {
                    field: intl.formatMessage({
                      id: 'pages.system.dict.fields.dictType',
                    }),
                  },
                ),
              },
              { max: 100 },
            ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.common.fields.status' }),
      dataIndex: 'status',
      valueType: 'switch',
      fieldProps: {
        checkedChildren: <CheckOutlined />,
        unCheckedChildren: <CloseOutlined />,
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.sortOrder' }),
      dataIndex: 'sortOrder',
      valueType: 'digit',
      fieldProps: { min: 0, max: 999 },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.remark' }),
      dataIndex: 'remark',
      valueType: 'textarea',
      fieldProps: { rows: 3 },
      formItemProps: { rules: [{ max: 500 }] },
    },
  ];

  const initialValues = record
    ? {
        dictName: record.dictName,
        dictType: record.dictType,
        status: record.status === 1,
        sortOrder: record.sortOrder,
        remark: record.remark,
      }
    : { status: true, sortOrder: 0 };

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
        const dto: API.SysDictTypeDTO = {
          dictName: values.dictName,
          dictType: isEdit ? record.dictType : values.dictType,
          status: values.status ? 1 : 0,
          sortOrder: values.sortOrder ?? 0,
          remark: values.remark,
        };
        if (isEdit) {
          await updateDictType(record.id, dto);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.update.success' }),
          );
        } else {
          await createDictType(dto);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.create.success' }),
          );
        }
      }}
      onSuccess={onSuccess}
    >
      <BetaSchemaForm<API.SysDictTypeVO>
        layoutType="Embed"
        columns={formColumns}
      />
    </CrudDrawerForm>
  );
};

export default DictTypeFormDrawer;
