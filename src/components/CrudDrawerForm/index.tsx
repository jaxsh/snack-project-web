import { DrawerForm } from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { Button } from 'antd';
import React, { cloneElement, useRef, useState } from 'react';

interface CrudDrawerFormProps {
  title: React.ReactNode;
  trigger: React.ReactElement<any>;
  onBeforeOpen?: () => Promise<void>;
  isPending?: boolean;
  initialValues?: Record<string, any>;
  onFinish: (values: any) => Promise<void>;
  onSuccess?: () => void;
  children: React.ReactNode;
}

function CrudDrawerForm({
  title,
  trigger,
  onBeforeOpen,
  isPending = false,
  initialValues,
  onFinish,
  onSuccess,
  children,
}: CrudDrawerFormProps) {
  const [open, setOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const intl = useIntl();
  const didSubmitRef = useRef(false);

  const handleTriggerClick = async () => {
    await onBeforeOpen?.();
    setFormKey((k) => k + 1);
    setOpen(true);
  };

  return (
    <>
      {cloneElement(trigger, { onClick: handleTriggerClick })}
      <DrawerForm
        key={formKey}
        title={title}
        open={open}
        onOpenChange={setOpen}
        submitter={{
          render: (props, defaultDoms) => [
            <Button key="reset" onClick={() => props.reset()}>
              {intl.formatMessage({ id: 'pages.common.action.reset' })}
            </Button>,
            defaultDoms[1],
          ],
          submitButtonProps: { loading: isPending },
        }}
        resize={{ minWidth: 400, maxWidth: window.innerWidth * 0.8 }}
        drawerProps={{
          destroyOnHidden: true,
          closable: { placement: 'end' },
          afterOpenChange: (isOpen) => {
            if (!isOpen && didSubmitRef.current) {
              didSubmitRef.current = false;
              onSuccess?.();
            }
          },
        }}
        initialValues={initialValues}
        onFinish={async (values) => {
          try {
            await onFinish(values);
            didSubmitRef.current = true;
            return true;
          } catch {
            return false;
          }
        }}
      >
        {children}
      </DrawerForm>
    </>
  );
}

export default CrudDrawerForm;
