import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React from 'react';
import ContentEditable from 'react-contenteditable';

import { FooterSectionSettings } from './FooterSectionSettings';

export type FooterSectionProps = {
  brand: string;
  tagline: string;
  linkOne: string;
  linkTwo: string;
  linkThree: string;
  note: string;
  background: Record<'r' | 'g' | 'b' | 'a', number>;
  borderColor: Record<'r' | 'g' | 'b' | 'a', number>;
  padding: number;
  headingColor: Record<'r' | 'g' | 'b' | 'a', number>;
  textColor: Record<'r' | 'g' | 'b' | 'a', number>;
  linkColor: Record<'r' | 'g' | 'b' | 'a', number>;
  noteColor: Record<'r' | 'g' | 'b' | 'a', number>;
};

const defaultProps: FooterSectionProps = {
  brand: 'Aspect Studio',
  tagline: 'Launch-ready landing systems for fast-moving teams.',
  linkOne: 'Docs',
  linkTwo: 'Changelog',
  linkThree: 'Support',
  note: 'Built with Craft.js — structured, reusable, and themeable.',
  background: { r: 249, g: 250, b: 251, a: 1 },
  borderColor: { r: 229, g: 231, b: 235, a: 1 },
  padding: 28,
  headingColor: { r: 17, g: 24, b: 39, a: 1 },
  textColor: { r: 75, g: 85, b: 99, a: 1 },
  linkColor: { r: 17, g: 24, b: 39, a: 1 },
  noteColor: { r: 107, g: 114, b: 128, a: 1 },
};

export const FooterSection: UserComponent<Partial<FooterSectionProps>> = (
  props,
) => {
  const {
    connectors: { connect },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const { brand, tagline, linkOne, linkTwo, linkThree, note } = {
    ...defaultProps,
    ...props,
  };

  const {
    background,
    borderColor,
    padding,
    headingColor,
    textColor,
    linkColor,
    noteColor,
  } = {
    ...defaultProps,
    ...props,
  };

  const rgba = (c?: Record<'r' | 'g' | 'b' | 'a', number>) =>
    c ? `rgba(${Object.values(c)})` : undefined;

  return (
    <footer
      className="w-full"
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      style={{
        borderTop: `1px solid ${rgba(borderColor) || '#e5e7eb'}`,
        padding: `${padding}px 4px`,
        backgroundColor: rgba(background) || '#f9fafb',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '20px',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ maxWidth: '440px' }}>
          <ContentEditable
            html={brand}
            disabled={!enabled}
            tagName="h4"
            onChange={(e) => {
              setProp((prop: Record<string, any>) => {
                prop.brand = e.target.value;
              }, 300);
            }}
            style={{
              margin: '0 0 6px',
              fontSize: '18px',
              color: rgba(headingColor) || '#111827',
            }}
          />
          <ContentEditable
            html={tagline}
            disabled={!enabled}
            tagName="p"
            onChange={(e) => {
              setProp((prop: Record<string, any>) => {
                prop.tagline = e.target.value;
              }, 300);
            }}
            style={{
              margin: 0,
              color: rgba(textColor) || '#4b5563',
              fontSize: '14px',
              lineHeight: 1.6,
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            gap: '18px',
            color: rgba(linkColor) || '#111827',
            fontWeight: 600,
            fontSize: '14px',
          }}
        >
          <ContentEditable
            html={linkOne}
            disabled={!enabled}
            tagName="span"
            onChange={(e) => {
              setProp((prop: Record<string, any>) => {
                prop.linkOne = e.target.value;
              }, 300);
            }}
          />
          <ContentEditable
            html={linkTwo}
            disabled={!enabled}
            tagName="span"
            onChange={(e) => {
              setProp((prop: Record<string, any>) => {
                prop.linkTwo = e.target.value;
              }, 300);
            }}
          />
          <ContentEditable
            html={linkThree}
            disabled={!enabled}
            tagName="span"
            onChange={(e) => {
              setProp((prop: Record<string, any>) => {
                prop.linkThree = e.target.value;
              }, 300);
            }}
          />
        </div>
      </div>
      <ContentEditable
        html={note}
        disabled={!enabled}
        tagName="p"
        onChange={(e) => {
          setProp((prop: Record<string, any>) => {
            prop.note = e.target.value;
          }, 300);
        }}
        style={{
          margin: '18px 0 0',
          color: rgba(noteColor) || '#6b7280',
          fontSize: '13px',
        }}
      />
    </footer>
  );
};

FooterSection.craft = {
  displayName: 'Footer',
  props: defaultProps,
  related: {
    toolbar: FooterSectionSettings,
  },
};
