import {
  CheckOutlined,
  CloseOutlined,
  EditOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { App, Button, Form, Input } from 'antd';
import type { FC } from 'react';
import { useState } from 'react';
import { CrudDrawerForm, RichTextEditor } from '@/components';
import {
  createMessageTemplate,
  updateMessageTemplate,
} from '@/services/system/message-template';

interface Props {
  onSuccess: () => void;
  record?: API.SysMessageTemplateVO;
}

interface FormContentProps {
  isEdit: boolean;
  initialType?: string;
}

function FormContent({ isEdit, initialType }: FormContentProps) {
  const intl = useIntl();
  const form = Form.useFormInstance();
  const [templateType, setTemplateType] = useState<string | undefined>(
    initialType,
  );

  const typeOptions = [
    {
      value: 'MAIL',
      label: intl.formatMessage({
        id: 'pages.system.messageTemplate.fields.templateType.mail',
      }),
    },
    {
      value: 'SMS',
      label: intl.formatMessage({
        id: 'pages.system.messageTemplate.fields.templateType.sms',
      }),
    },
    {
      value: 'SITE',
      label: intl.formatMessage({
        id: 'pages.system.messageTemplate.fields.templateType.site',
      }),
    },
  ];

  const useRichEditor = templateType === 'MAIL' || templateType === 'SITE';

  return (
    <>
      <ProFormText
        name="templateCode"
        label={intl.formatMessage({
          id: 'pages.system.messageTemplate.fields.templateCode',
        })}
        fieldProps={{ disabled: isEdit }}
        rules={[
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.messageTemplate.fields.templateCode',
                }),
              },
            ),
          },
        ]}
      />
      <ProFormText
        name="templateName"
        label={intl.formatMessage({
          id: 'pages.system.messageTemplate.fields.templateName',
        })}
        rules={[
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.messageTemplate.fields.templateName',
                }),
              },
            ),
          },
        ]}
      />
      <ProFormSelect
        name="templateType"
        label={intl.formatMessage({
          id: 'pages.system.messageTemplate.fields.templateType',
        })}
        options={typeOptions}
        rules={[
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.messageTemplate.fields.templateType',
                }),
              },
            ),
          },
        ]}
        fieldProps={{
          onChange: (val: string) => {
            setTemplateType(val);
            form.resetFields(['title', 'content']);
          },
        }}
      />
      {useRichEditor && (
        <ProFormText
          name="title"
          label={intl.formatMessage({
            id: 'pages.system.messageTemplate.fields.title',
          })}
        />
      )}
      {templateType !== undefined && (
        <Form.Item
          name="content"
          label={intl.formatMessage({
            id: 'pages.system.messageTemplate.fields.content',
          })}
        >
          {useRichEditor ? (
            <RichTextEditor
              placeholder={intl.formatMessage(
                { id: 'pages.common.validation.placeholder.input' },
                {
                  field: intl.formatMessage({
                    id: 'pages.system.messageTemplate.fields.content',
                  }),
                },
              )}
            />
          ) : (
            <Input.TextArea
              rows={4}
              placeholder={intl.formatMessage(
                { id: 'pages.common.validation.placeholder.input' },
                {
                  field: intl.formatMessage({
                    id: 'pages.system.messageTemplate.fields.content',
                  }),
                },
              )}
            />
          )}
        </Form.Item>
      )}
      <ProFormTextArea
        name="templateConfig"
        label={intl.formatMessage({
          id: 'pages.system.messageTemplate.fields.templateConfig',
        })}
        fieldProps={{ rows: 4 }}
        rules={[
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
        ]}
      />
      <ProFormSwitch
        name="status"
        label={intl.formatMessage({ id: 'pages.common.fields.status' })}
        checkedChildren={<CheckOutlined />}
        unCheckedChildren={<CloseOutlined />}
      />
      <ProFormTextArea
        name="remark"
        label={intl.formatMessage({ id: 'pages.common.fields.remark' })}
        fieldProps={{ rows: 2 }}
      />
    </>
  );
}

const MessageTemplateFormDrawer: FC<Props> = ({ onSuccess, record }) => {
  const { message } = App.useApp();
  const intl = useIntl();
  const isEdit = record !== undefined;

  const initialValues = record
    ? {
        templateCode: record.templateCode,
        templateName: record.templateName,
        templateType: record.templateType,
        title: record.title,
        content: record.content,
        templateConfig: record.templateConfig
          ? JSON.stringify(record.templateConfig, null, 2)
          : undefined,
        status: (record.status ?? 1) === 1,
        remark: record.remark,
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
        const dto: API.SysMessageTemplateDTO = {
          templateCode: values.templateCode,
          templateName: values.templateName,
          templateType: values.templateType,
          title: values.title || undefined,
          content: values.content || undefined,
          templateConfig: values.templateConfig
            ? JSON.parse(values.templateConfig)
            : undefined,
          status: values.status ? 1 : 0,
          remark: values.remark || undefined,
        };
        if (record) {
          await updateMessageTemplate(record.id, dto);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.update.success' }),
          );
        } else {
          await createMessageTemplate(dto);
          void message.success(
            intl.formatMessage({ id: 'pages.common.feedback.create.success' }),
          );
        }
      }}
      onSuccess={onSuccess}
    >
      <FormContent isEdit={isEdit} initialType={record?.templateType} />
    </CrudDrawerForm>
  );
};

export default MessageTemplateFormDrawer;
