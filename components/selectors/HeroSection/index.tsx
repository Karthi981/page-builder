import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React from 'react';
import ContentEditable from 'react-contenteditable';

import { HeroSectionSettings } from './HeroSectionSettings';

export type HeroSectionProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  align: 'left' | 'center';
  background: Record<'r' | 'g' | 'b' | 'a', number>;
  borderColor: Record<'r' | 'g' | 'b' | 'a', number>;
  padding: number;
  radius: number;
  shadow: number;
  titleColor: Record<'r' | 'g' | 'b' | 'a', number>;
  subtitleColor: Record<'r' | 'g' | 'b' | 'a', number>;
  eyebrowTextColor: Record<'r' | 'g' | 'b' | 'a', number>;
  eyebrowBg: Record<'r' | 'g' | 'b' | 'a', number>;
  primaryButtonBg: Record<'r' | 'g' | 'b' | 'a', number>;
  primaryButtonText: Record<'r' | 'g' | 'b' | 'a', number>;
  secondaryButtonBg: Record<'r' | 'g' | 'b' | 'a', number>;
  secondaryButtonText: Record<'r' | 'g' | 'b' | 'a', number>;
};

const defaultProps: HeroSectionProps = {
  eyebrow: 'Launch-ready',
  title: 'Ship polished experiences with fewer design cycles.',
  subtitle:
    'Pre-composed blocks, sane defaults, and a structured editor so teams move from idea to live page in hours.',
  primaryCta: 'Start a draft',
  secondaryCta: 'View guidelines',
  align: 'left',
  background: { r: 249, g: 250, b: 251, a: 1 },
  borderColor: { r: 229, g: 231, b: 235, a: 1 },
  padding: 40,
  radius: 20,
  shadow: 5,
  titleColor: { r: 15, g: 23, b: 42, a: 1 },
  subtitleColor: { r: 75, g: 85, b: 99, a: 1 },
  eyebrowTextColor: { r: 75, g: 85, b: 99, a: 1 },
  eyebrowBg: { r: 255, g: 255, b: 255, a: 1 },
  primaryButtonBg: { r: 17, g: 24, b: 39, a: 1 },
  primaryButtonText: { r: 255, g: 255, b: 255, a: 1 },
  secondaryButtonBg: { r: 255, g: 255, b: 255, a: 1 },
  secondaryButtonText: { r: 17, g: 24, b: 39, a: 1 },
};

export const HeroSection: UserComponent<Partial<HeroSectionProps>> = (
  props,
) => {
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
    primaryCta,
    secondaryCta,
    align,
    background,
    borderColor,
    padding,
    radius,
    shadow,
    titleColor,
    subtitleColor,
    eyebrowTextColor,
    eyebrowBg,
    primaryButtonBg,
    primaryButtonText,
    secondaryButtonBg,
    secondaryButtonText,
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
        backgroundColor: rgba(background) || '#f9fafb',
        border: `1px solid ${rgba(borderColor) || 'transparent'}`,
        borderRadius: `${radius}px`,
        padding: `${padding}px`,
        boxShadow:
          shadow === 0
            ? 'none'
            : `0 20px 50px rgba(0,0,0,${Math.min(0.25, shadow / 100)})`,
        textAlign: align,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          backgroundColor: rgba(eyebrowBg) || '#ffffff',
          borderRadius: '9999px',
          border: `1px solid ${rgba(borderColor) || '#e5e7eb'}`,
          color: rgba(eyebrowTextColor) || '#4b5563',
          fontSize: '12px',
          letterSpacing: '0.03em',
          marginBottom: '12px',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: '8px',
            height: '8px',
            borderRadius: '9999px',
            background: '#9ca3af',
          }}
        ></span>
        <ContentEditable
          html={eyebrow}
          disabled={!enabled}
          tagName="span"
          onChange={(e) => {
            setProp((prop: Record<string, any>) => {
              prop.eyebrow = e.target.value;
            }, 300);
          }}
        />
      </div>
      <ContentEditable
        html={title}
        disabled={!enabled}
        tagName="h2"
        onChange={(e) => {
          setProp((prop: Record<string, any>) => {
            prop.title = e.target.value;
          }, 300);
        }}
        style={{
          color: rgba(titleColor) || '#0f172a',
          fontSize: '36px',
          lineHeight: 1.2,
          fontWeight: 700,
          margin: '0 0 12px 0',
        }}
      />
      <ContentEditable
        html={subtitle}
        disabled={!enabled}
        tagName="p"
        onChange={(e) => {
          setProp((prop: Record<string, any>) => {
            prop.subtitle = e.target.value;
          }, 300);
        }}
        style={{
          color: rgba(subtitleColor) || '#4b5563',
          fontSize: '17px',
          lineHeight: 1.7,
          maxWidth: align === 'center' ? '720px' : '620px',
          margin: align === 'center' ? '0 auto 24px' : '0 0 24px 0',
        }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: align === 'center' ? 'center' : 'flex-start',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <button
          style={{
            backgroundColor: rgba(primaryButtonBg) || '#111827',
            color: rgba(primaryButtonText) || '#ffffff',
            borderRadius: '10px',
            padding: '12px 18px',
            fontWeight: 600,
            border: `1px solid ${rgba(primaryButtonBg) || '#111827'}`,
          }}
        >
          <ContentEditable
            html={primaryCta}
            disabled={!enabled}
            tagName="span"
            onChange={(e) => {
              setProp((prop: Record<string, any>) => {
                prop.primaryCta = e.target.value;
              }, 300);
            }}
          />
        </button>
        <button
          style={{
            backgroundColor: rgba(secondaryButtonBg) || '#ffffff',
            color: rgba(secondaryButtonText) || '#111827',
            borderRadius: '10px',
            padding: '12px 18px',
            fontWeight: 600,
            border: `1px solid ${rgba(borderColor) || '#d1d5db'}`,
          }}
        >
          <ContentEditable
            html={secondaryCta}
            disabled={!enabled}
            tagName="span"
            onChange={(e) => {
              setProp((prop: Record<string, any>) => {
                prop.secondaryCta = e.target.value;
              }, 300);
            }}
          />
        </button>
      </div>
    </div>
  );
};

HeroSection.craft = {
  displayName: 'Hero',
  props: defaultProps,
  related: {
    toolbar: HeroSectionSettings,
  },
};
