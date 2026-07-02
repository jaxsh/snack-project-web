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
import { createDictData, updateDictData } from '@/services/system/dict';

interface Props {
  dictType: string;
  onSuccess: () => void;
  record?: API.SysDictDataVO;
}

const DictDataFormDrawer: FC<Props> = ({ dictType, onSuccess, record }) => {
  const { message } = App.useApp();
  const intl = useIntl();
  const isEdit = record !== undefined;

  const formColumns: ProFormColumnsType<API.SysDictDataVO>[] = [
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.dictLabel' }),
      dataIndex: 'dictLabel',
      valueType: 'text',
      formItemProps: {
        rules: [
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.dict.fields.dictLabel',
                }),
              },
            ),
          },
          { max: 100 },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.dictValue' }),
      dataIndex: 'dictValue',
      valueType: 'text',
      formItemProps: {
        rules: [
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.dict.fields.dictValue',
                }),
              },
            ),
          },
          { max: 100 },
        ],
      },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.isDefault' }),
      dataIndex: 'isDefault',
      valueType: 'switch',
      fieldProps: {
        checkedChildren: <CheckOutlined />,
        unCheckedChildren: <CloseOutlined />,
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
      title: intl.formatMessage({ id: 'pages.system.dict.fields.cssClass' }),
      dataIndex: 'cssClass',
      valueType: 'text',
      formItemProps: { rules: [{ max: 100 }] },
    },
    {
      title: intl.formatMessage({ id: 'pages.system.dict.fields.listClass' }),
      dataIndex: 'listClass',
      valueType: 'text',
      formItemProps: { rules: [{ max: 100 }] },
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
        dictLabel: record.dictLabel,
        dictValue: record.dictValue,
        isDefault: record.isDefault === 1,
        status: record.status === 1,
        sortOrder: record.sortOrder,
        cssClass: record.cssClass,
        listClass: record.listClass,
        remark: record.remark,
      }
    : { isDefault: false, status: true, sortOrder: 0 };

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
        const dto: API.SysDictDataDTO = {
          dictType,
          dictLabel: values.dictLabel,
          dictValue: values.dictValue,
          isDefault: values.isDefault ? 1 : 0,
          status: values.status ? 1 : 0,
          sortOrder: values.sortOrder ?? 0,
          cssClass: values.cssClass,
          listClass: values.listClass,
          remark: values.remark,
        };
        if (isEdit) {
          await updateDictData(record.id, dto);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.update.success' }),
          );
        } else {
          await createDictData(dto);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.create.success' }),
          );
        }
      }}
      onSuccess={onSuccess}
    >
      <BetaSchemaForm<API.SysDictDataVO>
        layoutType="Embed"
        columns={formColumns}
      />
    </CrudDrawerForm>
  );
};

export default DictDataFormDrawer;
