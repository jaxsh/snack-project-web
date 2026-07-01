import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  HolderOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  ProFormDigit,
  ProFormSwitch,
  ProFormText,
  ProFormTreeSelect,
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
import { App, Button, Cascader, Drawer, Flex, Form, Input } from 'antd';
import type { FC, ReactElement } from 'react';
import React, { useEffect, useState } from 'react';
import { CrudDrawerForm } from '@/components';
import {
  createOrg,
  getOrgLevelNames,
  getOrgTree,
  updateOrg,
} from '@/services/system/org';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const pcaRaw = require('pca-data') as {
  provinces: { name: string; id: string }[];
  citys: Record<string, { name: string; id: string }[]>;
  areas: Record<string, { name: string; id: string }[]>;
};

const pcaOptions = pcaRaw.provinces.map((p) => ({
  label: p.name,
  value: p.name,
  children: (pcaRaw.citys[p.id] || []).map((c) => ({
    label: c.name,
    value: c.name,
    children: (pcaRaw.areas[c.id] || []).map((a) => ({
      label: a.name,
      value: a.name,
    })),
  })),
}));

type ParentOrgNode = {
  value: string;
  title: string;
  children?: ParentOrgNode[];
};

const convertToOrgTree = (
  nodes: API.TreeNode<API.SysOrgVO>[],
): ParentOrgNode[] =>
  nodes.map((node) => ({
    value: node.data.orgCode,
    title: node.data.orgName,
    children:
      node.children.length > 0 ? convertToOrgTree(node.children) : undefined,
  }));

const excludeOrgNode = (
  nodes: API.TreeNode<API.SysOrgVO>[],
  excludeCode: string,
): API.TreeNode<API.SysOrgVO>[] =>
  nodes
    .filter((n) => n.data.orgCode !== excludeCode)
    .map((n) => ({ ...n, children: excludeOrgNode(n.children, excludeCode) }));

interface LevelNameRow {
  id: string;
  levelName: string;
}

interface SortableRowProps {
  row: LevelNameRow;
  onDelete: () => void;
  onChange: (value: string) => void;
}

const SortableRow: FC<SortableRowProps> = ({ row, onDelete, onChange }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: row.id });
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
        <Input
          value={row.levelName}
          onChange={(e) => onChange(e.target.value)}
          style={{ flex: 1 }}
        />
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
  record?: API.SysOrgVO;
  parentCode?: string;
  onSuccess?: () => void;
}

const OrgFormDrawer: FC<Props> = ({
  trigger,
  record,
  parentCode,
  onSuccess,
}) => {
  const { message } = App.useApp();
  const intl = useIntl();

  const isEdit = record !== undefined;
  const isRoot = isEdit ? !record.parentCode : !parentCode;

  const [open, setOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [levelNameRows, setLevelNameRows] = useState<LevelNameRow[]>([]);

  const sensors = useSensors(useSensor(PointerSensor));

  useEffect(() => {
    if (!open) return;
    if (isEdit && record?.id) {
      void getOrgLevelNames(record.id).then((res) => {
        setLevelNameRows(
          (res.data || []).map((ln) => ({
            id: crypto.randomUUID(),
            levelName: ln.levelName,
          })),
        );
      });
    } else {
      setLevelNameRows([]);
    }
  }, [open]);

  const handleOpen = () => {
    setFormKey((k) => k + 1);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setLevelNameRows((rows) => {
        const oldIndex = rows.findIndex((r) => r.id === active.id);
        const newIndex = rows.findIndex((r) => r.id === over.id);
        return arrayMove(rows, oldIndex, newIndex);
      });
    }
  };

  const addRow = () =>
    setLevelNameRows((rows) => [
      ...rows,
      { id: crypto.randomUUID(), levelName: '' },
    ]);

  const deleteRow = (idx: number) =>
    setLevelNameRows((rows) => rows.filter((_, i) => i !== idx));

  const updateRowValue = (idx: number, value: string) =>
    setLevelNameRows((rows) =>
      rows.map((r, i) => (i === idx ? { ...r, levelName: value } : r)),
    );

  const defaultTrigger = (
    <Button type="primary" icon={<PlusOutlined />}>
      {intl.formatMessage({ id: 'pages.common.action.create' })}
    </Button>
  );

  const orgFormFields = (
    showParentSelect: boolean,
    editRecord?: API.SysOrgVO,
  ) => (
    <>
      {showParentSelect && editRecord && (
        <ProFormTreeSelect
          name="parentCode"
          label={intl.formatMessage({
            id: 'pages.system.org.fields.parentCode',
          })}
          request={async () => {
            const res = await getOrgTree();
            const filtered = excludeOrgNode(res.data || [], editRecord.orgCode);
            return convertToOrgTree(filtered);
          }}
          fieldProps={{ treeDefaultExpandAll: true, allowClear: true }}
          placeholder={intl.formatMessage(
            { id: 'pages.common.validation.placeholder.select' },
            {
              field: intl.formatMessage({
                id: 'pages.system.org.fields.parentCode',
              }),
            },
          )}
        />
      )}
      <ProFormText
        name="orgName"
        label={intl.formatMessage({ id: 'pages.system.org.fields.orgName' })}
        rules={[
          {
            required: true,
            message: intl.formatMessage(
              { id: 'pages.common.validation.required' },
              {
                field: intl.formatMessage({
                  id: 'pages.system.org.fields.orgName',
                }),
              },
            ),
          },
        ]}
      />
      <ProFormText
        name="shortName"
        label={intl.formatMessage({ id: 'pages.system.org.fields.shortName' })}
      />
      <Form.Item
        name="location"
        label={intl.formatMessage({ id: 'pages.system.org.fields.location' })}
      >
        <Cascader
          options={pcaOptions}
          showSearch
          style={{ width: '100%' }}
          placeholder={intl.formatMessage(
            { id: 'pages.common.validation.placeholder.select' },
            {
              field: intl.formatMessage({
                id: 'pages.system.org.fields.location',
              }),
            },
          )}
        />
      </Form.Item>
      <ProFormText
        name="address"
        label={intl.formatMessage({ id: 'pages.system.org.fields.address' })}
      />
      <ProFormText
        name="contactName"
        label={intl.formatMessage({
          id: 'pages.system.org.fields.contactName',
        })}
      />
      <ProFormText
        name="contactPhone"
        label={intl.formatMessage({
          id: 'pages.system.org.fields.contactPhone',
        })}
      />
      <ProFormDigit
        name="sortOrder"
        label={intl.formatMessage({ id: 'pages.system.org.fields.sortOrder' })}
        min={0}
        max={999}
      />
      <ProFormSwitch
        name="status"
        label={intl.formatMessage({ id: 'pages.system.org.fields.status' })}
        checkedChildren={<CheckOutlined />}
        unCheckedChildren={<CloseOutlined />}
      />
    </>
  );

  // Non-root: single-step CrudDrawerForm
  if (!isRoot) {
    const initialValues = isEdit
      ? {
          parentCode: record.parentCode || undefined,
          orgName: record.orgName,
          shortName: record.shortName,
          location: [record.province, record.city, record.district].filter(
            Boolean,
          ),
          address: record.address,
          contactName: record.contactName,
          contactPhone: record.contactPhone,
          sortOrder: record.sortOrder,
          status: (record.status ?? 1) === 1,
        }
      : { status: true, sortOrder: 0 };

    const handleFinish = async (values: Record<string, any>) => {
      const [province, city, district] = (values.location as string[]) || [];
      const dto: API.SysOrgDTO = {
        orgName: values.orgName,
        shortName: values.shortName || undefined,
        parentCode: isEdit ? (values.parentCode ?? null) : parentCode,
        province,
        city,
        district,
        address: values.address || undefined,
        contactName: values.contactName || undefined,
        contactPhone: values.contactPhone || undefined,
        sortOrder: values.sortOrder ?? 0,
        status: values.status ? 1 : 0,
      };

      if (isEdit) {
        await updateOrg(record.id, dto);
      } else {
        await createOrg(dto);
      }

      void message.success(
        intl.formatMessage({
          id: isEdit
            ? 'pages.common.feedback.update.success'
            : 'pages.common.feedback.create.success',
        }),
      );
    };

    return (
      <CrudDrawerForm
        title={intl.formatMessage({
          id: isEdit
            ? 'pages.common.action.edit'
            : 'pages.common.action.create',
        })}
        trigger={trigger ?? defaultTrigger}
        initialValues={initialValues}
        onFinish={handleFinish}
        onSuccess={onSuccess}
      >
        {orgFormFields(isEdit, record)}
      </CrudDrawerForm>
    );
  }

  // Root: two-step StepsForm in Drawer
  const rootInitialValues = isEdit
    ? {
        parentCode: record.parentCode || undefined,
        orgName: record.orgName,
        shortName: record.shortName,
        location: [record.province, record.city, record.district].filter(
          Boolean,
        ),
        address: record.address,
        contactName: record.contactName,
        contactPhone: record.contactPhone,
        sortOrder: record.sortOrder,
        status: (record.status ?? 1) === 1,
      }
    : { status: true, sortOrder: 0 };

  const handleRootFinish = async (allValues: Record<string, any>) => {
    const { parentCode: newParentCode, location, status, ...rest } = allValues;
    const [province, city, district] = (location as string[]) || [];
    const levelNames = levelNameRows
      .filter((r) => r.levelName?.trim())
      .map((r, i) => ({ level: i, levelName: r.levelName.trim() }));

    const dto: API.SysOrgDTO = {
      orgName: rest.orgName,
      shortName: rest.shortName || undefined,
      parentCode: isEdit ? (newParentCode ?? null) : parentCode,
      province,
      city,
      district,
      address: rest.address || undefined,
      contactName: rest.contactName || undefined,
      contactPhone: rest.contactPhone || undefined,
      sortOrder: rest.sortOrder ?? 0,
      status: status ? 1 : 0,
      levelNames: levelNames.length > 0 ? levelNames : undefined,
    };

    if (isEdit) {
      await updateOrg(record.id, dto);
    } else {
      await createOrg(dto);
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
        onFinish={handleRootFinish}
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
            footer={<div style={{ textAlign: 'right' }}>{submitter}</div>}
            destroyOnHidden
          >
            {dom}
          </Drawer>
        )}
      >
        <StepsForm.StepForm
          name="base"
          stepProps={{
            title: intl.formatMessage({
              id: 'pages.system.org.steps.basicInfo',
            }),
          }}
          initialValues={rootInitialValues}
        >
          {orgFormFields(isEdit, record)}
        </StepsForm.StepForm>
        <StepsForm.StepForm
          name="levelNames"
          stepProps={{
            title: intl.formatMessage({
              id: 'pages.system.org.steps.levelNames',
            }),
          }}
        >
          <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <SortableContext
              items={levelNameRows.map((r) => r.id)}
              strategy={verticalListSortingStrategy}
            >
              <Flex vertical gap={8} style={{ marginBottom: 8 }}>
                {levelNameRows.map((row, idx) => (
                  <SortableRow
                    key={row.id}
                    row={row}
                    onChange={(v) => updateRowValue(idx, v)}
                    onDelete={() => deleteRow(idx)}
                  />
                ))}
              </Flex>
            </SortableContext>
          </DndContext>
          <Button type="dashed" icon={<PlusOutlined />} onClick={addRow} block>
            {intl.formatMessage({ id: 'pages.common.action.create' })}
          </Button>
        </StepsForm.StepForm>
      </StepsForm>
    </>
  );
};

export default OrgFormDrawer;
