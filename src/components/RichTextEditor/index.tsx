import {
  BoldOutlined,
  ItalicOutlined,
  OrderedListOutlined,
  PictureOutlined,
  StrikethroughOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { Image } from '@tiptap/extension-image';
import { EditorContent, useEditor } from '@tiptap/react';
import { StarterKit } from '@tiptap/starter-kit';
import { Button, Space, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import React, { useEffect, useRef } from 'react';
import { uploadFile } from '@/services/system/file';

interface RichTextEditorProps {
  value?: string;
  onChange?: (html: string) => void;
  placeholder?: string;
}

const useStyles = createStyles(({ token, css }) => ({
  wrapper: css`
    border: 1px solid ${token.colorBorder};
    border-radius: ${token.borderRadius}px;
    transition: border-color 0.2s;

    &:focus-within {
      border-color: ${token.colorPrimary};
      box-shadow: 0 0 0 2px ${token.colorPrimaryBg};
    }
  `,
  toolbar: css`
    padding: 4px 8px;
    border-bottom: 1px solid ${token.colorBorderSecondary};
    background: ${token.colorFillAlter};
    border-radius: ${token.borderRadius}px ${token.borderRadius}px 0 0;
    display: flex;
    gap: 2px;
    flex-wrap: wrap;
    align-items: center;
  `,
  divider: css`
    width: 1px;
    height: 20px;
    background: ${token.colorBorder};
    margin: 0 4px;
  `,
  content: css`
    padding: 8px 12px;
    min-height: 160px;
    cursor: text;

    .ProseMirror {
      outline: none;
      min-height: 140px;

      p.is-editor-empty:first-child::before {
        content: attr(data-placeholder);
        color: ${token.colorTextPlaceholder};
        pointer-events: none;
        float: left;
        height: 0;
      }

      ul {
        list-style: disc;
        padding-left: 1.5em;
      }

      ol {
        list-style: decimal;
        padding-left: 1.5em;
      }

      blockquote {
        border-left: 3px solid ${token.colorBorder};
        padding-left: 12px;
        color: ${token.colorTextSecondary};
        margin: 8px 0;
      }

      img {
        max-width: 100%;
        height: auto;
        border-radius: ${token.borderRadiusSM}px;
      }

      p {
        margin: 0 0 4px;
      }
    }
  `,
}));

function RichTextEditor({ value, onChange, placeholder }: RichTextEditorProps) {
  const { styles } = useStyles();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const initializedRef = useRef(false);

  const editor = useEditor({
    extensions: [StarterKit, Image.configure({ inline: false })],
    content: value || '',
    onUpdate: ({ editor: ed }) => {
      onChange?.(ed.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== undefined && !initializedRef.current) {
      initializedRef.current = true;
      if (value !== editor.getHTML()) {
        editor.commands.setContent(value);
      }
    }
  }, [editor, value]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    e.target.value = '';
    const res = await uploadFile(file);
    const url = res?.data?.url;
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  if (!editor) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <Space size={0}>
          <Tooltip title="加粗">
            <Button
              type={editor.isActive('bold') ? 'primary' : 'text'}
              size="small"
              icon={<BoldOutlined />}
              onClick={() => editor.chain().focus().toggleBold().run()}
            />
          </Tooltip>
          <Tooltip title="斜体">
            <Button
              type={editor.isActive('italic') ? 'primary' : 'text'}
              size="small"
              icon={<ItalicOutlined />}
              onClick={() => editor.chain().focus().toggleItalic().run()}
            />
          </Tooltip>
          <Tooltip title="删除线">
            <Button
              type={editor.isActive('strike') ? 'primary' : 'text'}
              size="small"
              icon={<StrikethroughOutlined />}
              onClick={() => editor.chain().focus().toggleStrike().run()}
            />
          </Tooltip>
          <div className={styles.divider} />
          <Tooltip title="无序列表">
            <Button
              type={editor.isActive('bulletList') ? 'primary' : 'text'}
              size="small"
              icon={<UnorderedListOutlined />}
              onClick={() => editor.chain().focus().toggleBulletList().run()}
            />
          </Tooltip>
          <Tooltip title="有序列表">
            <Button
              type={editor.isActive('orderedList') ? 'primary' : 'text'}
              size="small"
              icon={<OrderedListOutlined />}
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
            />
          </Tooltip>
          <div className={styles.divider} />
          <Tooltip title="上传图片">
            <Button
              type="text"
              size="small"
              icon={<PictureOutlined />}
              onClick={() => fileInputRef.current?.click()}
            />
          </Tooltip>
        </Space>
      </div>
      <div className={styles.content}>
        <EditorContent editor={editor} placeholder={placeholder} />
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleImageUpload}
      />
    </div>
  );
}

export default RichTextEditor;
