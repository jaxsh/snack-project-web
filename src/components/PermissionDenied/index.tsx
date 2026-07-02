import { useIntl } from '@umijs/max';
import { Result } from 'antd';
import type { FC } from 'react';
import React from 'react';

const PermissionDenied: FC = () => {
  const intl = useIntl();
  return (
    <Result
      status="403"
      title="403"
      subTitle={intl.formatMessage({ id: 'pages.403.text.subTitle' })}
    />
  );
};

export default PermissionDenied;
