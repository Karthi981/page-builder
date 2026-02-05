import { useNode, useEditor } from '@craftjs/core';
import React from 'react';
import ContentEditable from 'react-contenteditable';

import { TextSettings } from './TextSettings';
import { AdvancedSettings } from '../../editor/PropertyControls';

export type TextProps = {
  fontSize: string;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  fontWeight: string;
  color: Record<'r' | 'g' | 'b' | 'a', string>;
  shadow: number;
  text: string;
  margin: { top: string; right: string; bottom: string; left: string };
  padding: { top: string; right: string; bottom: string; left: string };
  lineHeight: string;
  letterSpacing: string;
  tagName: string;
  advanced: AdvancedSettings;
};

export const Text = ({
  fontSize,
  textAlign,
  fontWeight,
  color,
  shadow,
  text,
  margin,
  padding,
  lineHeight,
  letterSpacing,
  tagName,
  advanced,
}: Partial<TextProps>) => {
  const {
    connectors: { connect },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const marginStyle = margin
    ? `${margin.top} ${margin.right} ${margin.bottom} ${margin.left}`
    : '0';
  const paddingStyle = padding
    ? `${padding.top} ${padding.right} ${padding.bottom} ${padding.left}`
    : '0';

  return (
    <ContentEditable
      innerRef={connect}
      html={text || ''}
      disabled={!enabled}
      onChange={(e) => {
        setProp(
          (prop: Partial<TextProps>) => (prop.text = e.target.value),
          500,
        );
      }}
      tagName={tagName || 'p'}
      style={{
        width: '100%',
        margin: marginStyle,
        padding: paddingStyle,
        color: color ? `rgba(${Object.values(color)})` : 'inherit',
        fontSize: fontSize || '16px',
        textShadow: `0px 0px 2px rgba(0,0,0,${(shadow || 0) / 100})`,
        fontWeight: fontWeight || '400',
        textAlign: textAlign || 'left',
        lineHeight: lineHeight || '1.6',
        letterSpacing: letterSpacing || '0px',
        opacity: (advanced?.opacity ?? 100) / 100,
        zIndex: advanced?.zIndex ?? 'auto',
      }}
      id={advanced?.anchorId || undefined}
      className={advanced?.customClasses || undefined}
    />
  );
};

Text.craft = {
  displayName: 'Text',
  props: {
    fontSize: '16px',
    textAlign: 'left',
    fontWeight: '400',
    color: { r: 55, g: 65, b: 81, a: 1 },
    margin: { top: '0px', right: '0px', bottom: '16px', left: '0px' },
    padding: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
    shadow: 0,
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    tagName: 'p',
    lineHeight: '1.6',
    letterSpacing: '0px',
    advanced: {
      opacity: 100,
      zIndex: 0,
      customClasses: '',
      anchorId: '',
      customCSS: '',
    },
  },
  related: {
    toolbar: TextSettings,
  },
};
