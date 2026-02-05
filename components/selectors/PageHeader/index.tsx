import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React from 'react';
import ContentEditable from 'react-contenteditable';

import { PageHeaderSettings } from './PageHeaderSettings';

export type PageHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  align: 'left' | 'center';
  background: Record<'r' | 'g' | 'b' | 'a', number>;
  borderColor: Record<'r' | 'g' | 'b' | 'a', number>;
  padding: number;
  radius: number;
  shadow: number;
  titleColor: Record<'r' | 'g' | 'b' | 'a', number>;
  subtitleColor: Record<'r' | 'g' | 'b' | 'a', number>;
  eyebrowColor: Record<'r' | 'g' | 'b' | 'a', number>;
  titleFontSize: number;
  subtitleFontSize: number;
};

const defaultProps: PageHeaderProps = {
  eyebrow: 'Product Overview',
  title: 'Build confident, conversion-ready pages',
  subtitle:
    'Compose entire landing experiences with reusable blocks and thoughtful defaults that stay on-brand.',
  align: 'center',
  background: { r: 255, g: 255, b: 255, a: 1 },
  borderColor: { r: 229, g: 231, b: 235, a: 1 },
  padding: 24,
  radius: 16,
  shadow: 4,
  titleColor: { r: 17, g: 24, b: 39, a: 1 },
  subtitleColor: { r: 75, g: 85, b: 99, a: 1 },
  eyebrowColor: { r: 107, g: 114, b: 128, a: 1 },
  titleFontSize: 32,
  subtitleFontSize: 16,
};

export const PageHeader: UserComponent<Partial<PageHeaderProps>> = (props) => {
  const {
    connectors: { connect },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const {
    eyebrow,
    title,
    subtitle,
    align,
    background,
    borderColor,
    padding,
    radius,
    shadow,
    titleColor,
    subtitleColor,
    eyebrowColor,
    titleFontSize,
    subtitleFontSize,
  } = {
    ...defaultProps,
    ...props,
  };

  const rgba = (c?: Record<'r' | 'g' | 'b' | 'a', number>) =>
    c ? `rgba(${Object.values(c)})` : undefined;

  return (
    <div
      className="w-full"
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      style={{
        textAlign: align,
        padding: `${padding}px`,
        backgroundColor: rgba(background) || '#ffffff',
        borderRadius: `${radius}px`,
        border: `1px solid ${rgba(borderColor) || 'transparent'}`,
        boxShadow:
          shadow === 0
            ? 'none'
            : `0 15px 40px rgba(0,0,0,${Math.min(0.25, shadow / 100)})`,
      }}
    >
      {eyebrow && (
        <ContentEditable
          html={eyebrow}
          disabled={!enabled}
          onChange={(e) => {
            setProp((prop: Record<string, any>) => {
              prop.eyebrow = e.target.value;
            }, 300);
          }}
          tagName="p"
          style={{
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontSize: '12px',
            color: rgba(eyebrowColor) || '#6b7280',
            marginBottom: '12px',
          }}
        />
      )}
      <ContentEditable
        html={title}
        disabled={!enabled}
        onChange={(e) => {
          setProp((prop: Record<string, any>) => {
            prop.title = e.target.value;
          }, 300);
        }}
        tagName="h1"
        style={{
          color: rgba(titleColor) || '#111827',
          fontSize: `${titleFontSize}px`,
          lineHeight: 1.2,
          fontWeight: 700,
          marginBottom: '12px',
        }}
      />
      <ContentEditable
        html={subtitle}
        disabled={!enabled}
        onChange={(e) => {
          setProp((prop: Record<string, any>) => {
            prop.subtitle = e.target.value;
          }, 300);
        }}
        tagName="p"
        style={{
          color: rgba(subtitleColor) || '#4b5563',
          fontSize: `${subtitleFontSize}px`,
          lineHeight: 1.6,
          margin: 0,
        }}
      />
    </div>
  );
};

PageHeader.craft = {
  displayName: 'Page Header',
  props: defaultProps,
  related: {
    toolbar: PageHeaderSettings,
  },
};
