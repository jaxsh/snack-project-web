import {
  DeleteOutlined,
  HolderOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  StepsForm,
} from '@ant-design/pro-components';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useIntl } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Drawer,
  Flex,
  Input,
  InputNumber,
  Result,
  Select,
  Typography,
} from 'antd';
import type { FC, ReactElement } from 'react';
import React, { useEffect, useMemo, useState } from 'react';
import {
  createIdRule,
  getIdRuleById,
  updateIdRule,
} from '@/services/system/idRule';

const DATE_PATTERN_OPTIONS = [
  { label: 'yyyyMMdd', value: 'yyyyMMdd' },
  { label: 'yyyyMM', value: 'yyyyMM' },
  { label: 'yyyy', value: 'yyyy' },
  { label: 'MM', value: 'MM' },
  { label: 'dd', value: 'dd' },
  { label: 'yyyyMMddHHmmss', value: 'yyyyMMddHHmmss' },
  { label: 'HHmmss', value: 'HHmmss' },
];

interface SegmentRow {
  id: string;
  segmentType: string;
  config: Record<string, any>;
}

interface SortableSegmentRowProps {
  row: SegmentRow;
  error?: string;
  segmentTypeOptions: { label: string; value: string }[];
  configPlaceholders: Record<string, string>;
  onDelete: () => void;
  onTypeChange: (type: string) => void;
  onConfigChange: (config: Record<string, any>) => void;
}

const SortableSegmentRow: FC<SortableSegmentRowProps> = ({
  row,
  error,
  segmentTypeOptions,
  configPlaceholders,
  onDelete,
  onTypeChange,
  onConfigChange,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: row.id });

  const renderConfigInput = () => {
    switch (row.segmentType) {
      case 'FIXED':
        return (
          <Input
            value={(row.config.value as string) ?? ''}
            placeholder={configPlaceholders.value}
            onChange={(e) => onConfigChange({ value: e.target.value })}
            style={{ flex: 1 }}
          />
        );
      case 'DATE':
        return (
          <Select
            value={(row.config.pattern as string) || undefined}
            options={DATE_PATTERN_OPTIONS}
            onChange={(v) => onConfigChange({ pattern: v })}
            style={{ flex: 1 }}
          />
        );
      case 'SEQUENCE':
        return (
          <InputNumber
            value={(row.config.length as number) ?? undefined}
            placeholder={configPlaceholders.length}
            min={1}
            max={20}
            precision={0}
            onChange={(v) => onConfigChange({ length: v })}
            style={{ flex: 1 }}
          />
        );
      case 'RANDOM':
        return (
          <InputNumber
            value={(row.config.length as number) ?? undefined}
            placeholder={configPlaceholders.length}
            min={1}
            max={20}
            precision={0}
            onChange={(v) => onConfigChange({ length: v })}
            style={{ flex: 1 }}
          />
        );
      case 'ARG':
        return (
          <Input
            value={(row.config.key as string) ?? ''}
            placeholder={configPlaceholders.key}
            onChange={(e) => onConfigChange({ key: e.target.value })}
            style={{ flex: 1 }}
          />
        );
      default:
        return <div style={{ flex: 1 }} />;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <Flex align="center" gap={8}>
        <HolderOutlined
          {...attributes}
          {...listeners}
          style={{ cursor: 'grab', color: '#bbb', touchAction: 'none' }}
        />
        <Select
          value={row.segmentType || undefined}
          options={segmentTypeOptions}
          onChange={(v) => onTypeChange(v)}
          style={{ width: 140 }}
        />
        <Flex vertical style={{ flex: 1 }} gap={2}>
          {renderConfigInput()}
          {error && (
            <Typography.Text type="danger" style={{ fontSize: 12 }}>
              {error}
            </Typography.Text>
          )}
        </Flex>
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={onDelete}
        />
      </Flex>
    </div>
  );
};

interface Props {
  trigger?: ReactElement;
  record?: API.SysIdRuleVO;
  onSuccess?: () => void;
}

const IdRuleFormDrawer: FC<Props> = ({ trigger, record, onSuccess }) => {
  const { message } = App.useApp();
  const intl = useIntl();

  const isEdit = record !== undefined;

  const [open, setOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [fetchFailed, setFetchFailed] = useState(false);
  const [segmentRows, setSegmentRows] = useState<SegmentRow[]>([]);
  const [rowErrors, setRowErrors] = useState<Record<string, string>>({});

  const sensors = useSensors(useSensor(PointerSensor));

  const segmentTypeOptions = useMemo(
    () => [
      {
        label: intl.formatMessage({
          id: 'pages.system.idRule.dict.segmentType.FIXED',
        }),
        value: 'FIXED',
      },
      {
        label: intl.formatMessage({
          id: 'pages.system.idRule.dict.segmentType.DATE',
        }),
        value: 'DATE',
      },
      {
        label: intl.formatMessage({
          id: 'pages.system.idRule.dict.segmentType.SEQUENCE',
        }),
        value: 'SEQUENCE',
      },
      {
        label: intl.formatMessage({
          id: 'pages.system.idRule.dict.segmentType.RANDOM',
        }),
        value: 'RANDOM',
      },
      {
        label: intl.formatMessage({
          id: 'pages.system.idRule.dict.segmentType.ARG',
        }),
        value: 'ARG',
      },
    ],
    [intl],
  );

  const resetCycleOptions = useMemo(
    () => [
      {
        label: intl.formatMessage({
          id: 'pages.system.idRule.dict.resetCycle.NEVER',
        }),
        value: 'NEVER',
      },
      {
        label: intl.formatMessage({
          id: 'pages.system.idRule.dict.resetCycle.DAILY',
        }),
        value: 'DAILY',
      },
      {
        label: intl.formatMessage({
          id: 'pages.system.idRule.dict.resetCycle.MONTHLY',
        }),
        value: 'MONTHLY',
      },
      {
        label: intl.formatMessage({
          id: 'pages.system.idRule.dict.resetCycle.YEARLY',
        }),
        value: 'YEARLY',
      },
    ],
    [intl],
  );

  const configPlaceholders = useMemo(
    () => ({
      value: intl.formatMessage({
        id: 'pages.system.idRule.fields.config.value',
      }),
      length: intl.formatMessage({
        id: 'pages.system.idRule.fields.config.length',
      }),
      key: intl.formatMessage({
        id: 'pages.system.idRule.fields.config.key',
      }),
    }),
    [intl],
  );

  useEffect(() => {
    if (!open) return;
    if (isEdit && record?.id) {
      void getIdRuleById(record.id)
        .then((res) => {
          setFetchFailed(false);
          setSegmentRows(
            (res.data?.segments ?? []).map((seg) => ({
              id: crypto.randomUUID(),
              segmentType: seg.segmentType,
              config: { ...seg.config },
            })),
          );
        })
        .catch(() => {
          setFetchFailed(true);
        });
    } else {
      setSegmentRows([]);
    }
  }, [open]);

  const handleOpen = () => {
    setFormKey((k) => k + 1);
    setRowErrors({});
    setFetchFailed(false);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setFetchFailed(false);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setSegmentRows((rows) => {
        const oldIndex = rows.findIndex((r) => r.id === active.id);
        const newIndex = rows.findIndex((r) => r.id === over.id);
        return arrayMove(rows, oldIndex, newIndex);
      });
    }
  };

  const addRow = () =>
    setSegmentRows((rows) => [
      ...rows,
      { id: crypto.randomUUID(), segmentType: 'FIXED', config: {} },
    ]);

  const deleteRow = (idx: number) =>
    setSegmentRows((rows) => rows.filter((_, i) => i !== idx));

  const updateRowType = (idx: number, type: string) => {
    setSegmentRows((rows) =>
      rows.map((r, i) =>
        i === idx ? { ...r, segmentType: type, config: {} } : r,
      ),
    );
    setRowErrors((prev) => {
      const id = segmentRows[idx]?.id;
      if (!id) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const updateRowConfig = (idx: number, config: Record<string, any>) => {
    setSegmentRows((rows) =>
      rows.map((r, i) => (i === idx ? { ...r, config } : r)),
    );
    setRowErrors((prev) => {
      const id = segmentRows[idx]?.id;
      if (!id) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const validateSegments = (): boolean => {
    if (segmentRows.length === 0) {
      void message.error(
        intl.formatMessage({
          id: 'pages.system.idRule.validation.segmentsRequired',
        }),
      );
      return false;
    }
    const errors: Record<string, string> = {};
    const req = (fieldId: string) =>
      intl.formatMessage(
        { id: 'pages.common.validation.required' },
        { field: intl.formatMessage({ id: fieldId }) },
      );
    segmentRows.forEach((r) => {
      switch (r.segmentType) {
        case 'FIXED':
          if (!r.config.value)
            errors[r.id] = req('pages.system.idRule.fields.config.value');
          break;
        case 'DATE':
          if (!r.config.pattern)
            errors[r.id] = req('pages.system.idRule.fields.config.pattern');
          break;
        case 'SEQUENCE':
        case 'RANDOM':
          if (!r.config.length)
            errors[r.id] = req('pages.system.idRule.fields.config.length');
          break;
        case 'ARG':
          if (!r.config.key)
            errors[r.id] = req('pages.system.idRule.fields.config.key');
          break;
        default:
          break;
      }
    });
    setRowErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const idPreview = useMemo(() => {
    if (segmentRows.length === 0) return '';
    const now = new Date();
    const yyyy = now.getFullYear().toString();
    const MM = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const HH = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const formatDate = (pattern: string) =>
      pattern
        .replace('yyyyMMddHHmmss', `${yyyy}${MM}${dd}${HH}${mm}${ss}`)
        .replace('yyyyMMdd', `${yyyy}${MM}${dd}`)
        .replace('yyyyMM', `${yyyy}${MM}`)
        .replace('yyyy', yyyy)
        .replace('HHmmss', `${HH}${mm}${ss}`)
        .replace('MM', MM)
        .replace('dd', dd)
        .replace('HH', HH)
        .replace('mm', mm)
        .replace('ss', ss);
    return segmentRows
      .map((r) => {
        switch (r.segmentType) {
          case 'FIXED':
            return (r.config.value as string) ?? '';
          case 'DATE':
            return formatDate((r.config.pattern as string) || 'yyyyMMdd');
          case 'SEQUENCE': {
            const len = (r.config.length as number) || 4;
            return '1'.padStart(len, '0');
          }
          case 'RANDOM': {
            const len = (r.config.length as number) || 4;
            return Array.from({ length: len }, () =>
              Math.floor(Math.random() * 10).toString(),
            ).join('');
          }
          case 'ARG':
            return `{${(r.config.key as string) || 'key'}}`;
          default:
            return '';
        }
      })
      .join('');
  }, [segmentRows]);

  const handleFinish = async (allValues: Record<string, any>) => {
    if (!validateSegments()) return false;
    const segments = segmentRows.map((r) => ({
      segmentType: r.segmentType,
      config: r.config,
    }));

    const dto: API.SysIdRuleDTO = {
      ruleCode: allValues.ruleCode,
      ruleName: allValues.ruleName,
      description: allValues.description || undefined,
      resetCycle: allValues.resetCycle,
      segments,
    };

    if (isEdit) {
      await updateIdRule(record.id, dto);
    } else {
      await createIdRule(dto);
    }

    void message.success(
      intl.formatMessage({
        id: isEdit
          ? 'pages.common.feedback.update.success'
          : 'pages.common.feedback.create.success',
      }),
    );
    setOpen(false);
    onSuccess?.();
    return true;
  };

  const defaultTrigger = isEdit ? (
    <a>{intl.formatMessage({ id: 'pages.common.action.edit' })}</a>
  ) : (
    <Button type="primary" icon={<PlusOutlined />}>
      {intl.formatMessage({ id: 'pages.common.action.create' })}
    </Button>
  );

  const step1InitialValues = isEdit
    ? {
        ruleCode: record.ruleCode,
        ruleName: record.ruleName,
        description: record.description,
        resetCycle: record.resetCycle,
      }
    : undefined;

  return (
    <>
      <span
        role="presentation"
        style={{ display: 'inline-block' }}
        onClick={handleOpen}
      >
        {trigger ?? defaultTrigger}
      </span>
      <StepsForm
        key={formKey}
        submitter={{
          render: (_props, dom) => {
            if (dom.length <= 1) {
              return <Flex justify="flex-end">{dom}</Flex>;
            }
            const [pre, ...rest] = dom;
            return (
              <Flex justify="space-between">
                <div>{pre}</div>
                <Flex gap={8}>{rest}</Flex>
              </Flex>
            );
          },
        }}
        onFinish={handleFinish}
        stepsFormRender={(dom, submitter) => (
          <Drawer
            open={open}
            onClose={handleClose}
            title={intl.formatMessage({
              id: isEdit
                ? 'pages.common.action.edit'
                : 'pages.common.action.create',
            })}
            size={520}
            footer={fetchFailed ? null : submitter}
            destroyOnHidden
          >
            {fetchFailed ? (
              <Result
                status="403"
                title="403"
                subTitle={intl.formatMessage({ id: 'pages.403.text.subTitle' })}
              />
            ) : (
              dom
            )}
          </Drawer>
        )}
      >
        <StepsForm.StepForm
          name="base"
          stepProps={{
            title: intl.formatMessage({
              id: 'pages.system.idRule.steps.basicInfo',
            }),
          }}
          initialValues={step1InitialValues}
        >
          <ProFormText
            name="ruleCode"
            label={intl.formatMessage({
              id: 'pages.system.idRule.fields.ruleCode',
            })}
            disabled={isEdit}
            rules={[
              {
                required: true,
                message: intl.formatMessage(
                  { id: 'pages.common.validation.required' },
                  {
                    field: intl.formatMessage({
                      id: 'pages.system.idRule.fields.ruleCode',
                    }),
                  },
                ),
              },
              { max: 64 },
            ]}
          />
          <ProFormText
            name="ruleName"
            label={intl.formatMessage({
              id: 'pages.system.idRule.fields.ruleName',
            })}
            rules={[
              {
                required: true,
                message: intl.formatMessage(
                  { id: 'pages.common.validation.required' },
                  {
                    field: intl.formatMessage({
                      id: 'pages.system.idRule.fields.ruleName',
                    }),
                  },
                ),
              },
              { max: 100 },
            ]}
          />
          <ProFormSelect
            name="resetCycle"
            label={intl.formatMessage({
              id: 'pages.system.idRule.fields.resetCycle',
            })}
            options={resetCycleOptions}
            rules={[
              {
                required: true,
                message: intl.formatMessage(
                  { id: 'pages.common.validation.required' },
                  {
                    field: intl.formatMessage({
                      id: 'pages.system.idRule.fields.resetCycle',
                    }),
                  },
                ),
              },
            ]}
          />
          <ProFormTextArea
            name="description"
            label={intl.formatMessage({
              id: 'pages.system.idRule.fields.description',
            })}
            fieldProps={{ rows: 3, maxLength: 255, showCount: true }}
          />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          name="segments"
          stepProps={{
            title: intl.formatMessage({
              id: 'pages.system.idRule.steps.segments',
            }),
          }}
        >
          {idPreview && (
            <Alert
              type="info"
              showIcon={false}
              style={{ marginBottom: 16 }}
              title={idPreview}
            />
          )}
          <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <SortableContext
              items={segmentRows.map((r) => r.id)}
              strategy={verticalListSortingStrategy}
            >
              <Flex vertical gap={8} style={{ marginBottom: 8 }}>
                {segmentRows.map((row, idx) => (
                  <SortableSegmentRow
                    key={row.id}
                    row={row}
                    error={rowErrors[row.id]}
                    segmentTypeOptions={segmentTypeOptions}
                    configPlaceholders={configPlaceholders}
                    onTypeChange={(type) => updateRowType(idx, type)}
                    onConfigChange={(config) => updateRowConfig(idx, config)}
                    onDelete={() => deleteRow(idx)}
                  />
                ))}
              </Flex>
            </SortableContext>
          </DndContext>
          <Button type="dashed" icon={<PlusOutlined />} onClick={addRow} block>
            {intl.formatMessage({
              id: 'pages.common.action.add',
            })}
          </Button>
        </StepsForm.StepForm>
      </StepsForm>
    </>
  );
};

export default IdRuleFormDrawer;
