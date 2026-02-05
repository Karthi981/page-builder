import {
  UserComponent,
  useEditor as useCraftEditor,
  useNode,
} from '@craftjs/core';
import React from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

import { RichTextSettings } from './RichTextSettings';

export type RichTextProps = {
  content: string;
  textAlign: 'left' | 'center' | 'right';
  color: Record<'r' | 'g' | 'b' | 'a', number>;
  fontSize: number;
  lineHeight: number;
};

const defaultProps: RichTextProps = {
  content: '<p><strong>Rich text</strong> — edit me inline.</p>',
  textAlign: 'left',
  color: { r: 17, g: 24, b: 39, a: 1 },
  fontSize: 16,
  lineHeight: 1.7,
};

export const RichText: UserComponent<Partial<RichTextProps>> = (props) => {
  const {
    connectors: { connect },
    setProp,
  } = useNode();

  const { enabled } = useCraftEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const { content, textAlign, color, fontSize, lineHeight } = {
    ...defaultProps,
    ...props,
  };

  const rgba = (c?: Record<'r' | 'g' | 'b' | 'a', number>) =>
    c ? `rgba(${Object.values(c)})` : undefined;

  const editor = useEditor({
    extensions: [StarterKit],
    content,
    editable: !!enabled,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      setProp((prop: Record<string, any>) => {
        prop.content = html;
      }, 500);
    },
  });

  React.useEffect(() => {
    if (!editor) return;
    editor.setEditable(!!enabled);
  }, [editor, enabled]);

  React.useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    if (content && current !== content) {
      editor.commands.setContent(content, { emitUpdate: false });
    }
  }, [editor, content]);

  return (
    <div
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      className="w-full richtext"
      style={{
        textAlign,
        color: rgba(color) || 'inherit',
        fontSize: `${fontSize}px`,
        lineHeight,
      }}
    >
      <EditorContent editor={editor} />
    </div>
  );
};

RichText.craft = {
  displayName: 'RichText',
  props: defaultProps,
  related: {
    toolbar: RichTextSettings,
  },
};
