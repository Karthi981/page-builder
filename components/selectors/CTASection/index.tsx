import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React from 'react';
import ContentEditable from 'react-contenteditable';

import { CTASectionSettings } from './CTASectionSettings';

export type CTASectionProps = {
  title: string;
  copy: string;
  buttonText: string;
  background: Record<'r' | 'g' | 'b' | 'a', number>;
  borderColor: Record<'r' | 'g' | 'b' | 'a', number>;
  padding: number;
  radius: number;
  shadow: number;
  titleColor: Record<'r' | 'g' | 'b' | 'a', number>;
  copyColor: Record<'r' | 'g' | 'b' | 'a', number>;
  buttonBg: Record<'r' | 'g' | 'b' | 'a', number>;
  buttonTextColor: Record<'r' | 'g' | 'b' | 'a', number>;
  backgroundImageUrl: string;
  backgroundImageSize: string;
  backgroundImagePosition: string;
  backgroundImageRepeat: string;
};

const defaultProps: CTASectionProps = {
  title: 'Ready to design your next launch?',
  copy: 'Save crafted layouts, reuse winning sections, and keep every page consistent without slowing down the team.',
  buttonText: 'Review & publish',
  background: { r: 248, g: 250, b: 252, a: 1 },
  borderColor: { r: 229, g: 231, b: 235, a: 1 },
  padding: 28,
  radius: 18,
  shadow: 4,
  titleColor: { r: 15, g: 23, b: 42, a: 1 },
  copyColor: { r: 75, g: 85, b: 99, a: 1 },
  buttonBg: { r: 17, g: 24, b: 39, a: 1 },
  buttonTextColor: { r: 255, g: 255, b: 255, a: 1 },
  backgroundImageUrl: '',
  backgroundImageSize: 'cover',
  backgroundImagePosition: 'center',
  backgroundImageRepeat: 'no-repeat',
};

export const CTASection: UserComponent<Partial<CTASectionProps>> = (props) => {
  const {
    connectors: { connect },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const {
    title,
    copy,
    buttonText,
    background,
    borderColor,
    padding,
    radius,
    shadow,
    titleColor,
    copyColor,
    buttonBg,
    buttonTextColor,
    backgroundImageUrl,
    backgroundImageSize,
    backgroundImagePosition,
    backgroundImageRepeat,
  } = { ...defaultProps, ...props };

  const rgba = (c?: Record<'r' | 'g' | 'b' | 'a', number>) =>
    c ? `rgba(${Object.values(c)})` : undefined;

  return (
    <div
      className="w-full"
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      style={{
        backgroundColor: rgba(background) || '#f8fafc',
        backgroundImage: backgroundImageUrl
          ? `url("${backgroundImageUrl}")`
          : 'none',
        backgroundSize: backgroundImageSize || 'cover',
        backgroundPosition: backgroundImagePosition || 'center',
        backgroundRepeat: backgroundImageRepeat || 'no-repeat',
        border: `1px solid ${rgba(borderColor) || '#e5e7eb'}`,
        borderRadius: `${radius}px`,
        padding: `${padding}px`,
        boxShadow:
          shadow === 0
            ? 'none'
            : `0 16px 40px rgba(0,0,0,${Math.min(0.25, shadow / 100)})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        flexWrap: 'wrap',
      }}
    >
      <div style={{ maxWidth: '640px' }}>
        <ContentEditable
          html={title}
          disabled={!enabled}
          tagName="h3"
          onChange={(e) => {
            setProp((prop: Record<string, any>) => {
              prop.title = e.target.value;
            }, 300);
          }}
          style={{
            color: rgba(titleColor) || '#0f172a',
            fontSize: '24px',
            margin: '0 0 8px',
            lineHeight: 1.3,
          }}
        />
        <ContentEditable
          html={copy}
          disabled={!enabled}
          tagName="p"
          onChange={(e) => {
            setProp((prop: Record<string, any>) => {
              prop.copy = e.target.value;
            }, 300);
          }}
          style={{
            color: rgba(copyColor) || '#4b5563',
            fontSize: '15px',
            margin: 0,
            lineHeight: 1.6,
          }}
        />
      </div>
      <button
        style={{
          backgroundColor: rgba(buttonBg) || '#111827',
          color: rgba(buttonTextColor) || '#ffffff',
          borderRadius: '9999px',
          padding: '12px 20px',
          border: `1px solid ${rgba(buttonBg) || '#111827'}`,
          fontWeight: 600,
          whiteSpace: 'nowrap',
        }}
      >
        <ContentEditable
          html={buttonText}
          disabled={!enabled}
          tagName="span"
          onChange={(e) => {
            setProp((prop: Record<string, any>) => {
              prop.buttonText = e.target.value;
            }, 300);
          }}
        />
      </button>
    </div>
  );
};

CTASection.craft = {
  displayName: 'CTA',
  props: defaultProps,
  related: {
    toolbar: CTASectionSettings,
  },
};
