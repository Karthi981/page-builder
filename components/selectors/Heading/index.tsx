'use client';

import { useNode } from '@craftjs/core';
import React from 'react';
import { HeadingSettings } from './HeadingSettings';
import { AdvancedSettings } from '../../editor/PropertyControls';

interface HeadingProps {
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  text?: string;
  fontSize?: string;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  color?: {
    r: number | string;
    g: number | string;
    b: number | string;
    a: number | string;
  };
  background?: {
    r: number | string;
    g: number | string;
    b: number | string;
    a: number | string;
  };
  padding?: { top: string; right: string; bottom: string; left: string };
  margin?: { top: string; right: string; bottom: string; left: string };
  lineHeight?: string;
  letterSpacing?: string;
  advanced?: AdvancedSettings;
}

function getHeadingStyles(props: HeadingProps) {
  const color = props.color
    ? `rgba(${props.color.r}, ${props.color.g}, ${props.color.b}, ${props.color.a})`
    : '#000';
  const background = props.background
    ? `rgba(${props.background.r}, ${props.background.g}, ${props.background.b}, ${props.background.a})`
    : 'transparent';

  const padding = props.padding
    ? `${props.padding.top} ${props.padding.right} ${props.padding.bottom} ${props.padding.left}`
    : '0';
  const margin = props.margin
    ? `${props.margin.top} ${props.margin.right} ${props.margin.bottom} ${props.margin.left}`
    : '0';

  return {
    fontSize: props.fontSize || '40px',
    fontWeight: props.fontWeight || '700',
    textAlign: props.textAlign || 'left',
    textTransform: props.textTransform || 'none',
    color,
    background,
    padding,
    margin,
    lineHeight: props.lineHeight || '1.2',
    letterSpacing: props.letterSpacing || '0px',
    opacity: (props.advanced?.opacity ?? 100) / 100,
    zIndex: props.advanced?.zIndex ?? 'auto',
  };
}

export function Heading(props: HeadingProps) {
  const {
    connectors: { connect, drag },
    selected,
    actions,
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  const HeadingTag = (props.level || 'h2') as keyof React.JSX.IntrinsicElements;
  const styles = getHeadingStyles(props);
  const anchorId = props.advanced?.anchorId;
  const customClasses = props.advanced?.customClasses;

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    actions.setProp((innerProps: HeadingProps) => {
      innerProps.text = (e.target as HTMLElement).textContent || 'Heading Text';
    });
  };

  return React.createElement(
    HeadingTag,
    {
      ref: (ref: HTMLElement | null) => {
        if (ref) connect(drag(ref));
      },
      contentEditable: selected,
      onBlur: handleBlur,
      suppressContentEditableWarning: true,
      style: styles,
      id: anchorId || undefined,
      className: customClasses || undefined,
    },
    props.text || 'Heading Text',
  );
}

Heading.craft = {
  displayName: 'Heading',
  defaultProps: {
    level: 'h2',
    text: 'Heading Text',
    fontSize: '40px',
    fontWeight: '700',
    textAlign: 'left',
    textTransform: 'none',
    color: { r: 0, g: 0, b: 0, a: 1 },
    background: { r: 255, g: 255, b: 255, a: 0 },
    padding: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
    margin: { top: '0px', right: '0px', bottom: '16px', left: '0px' },
    lineHeight: '1.2',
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
    toolbar: HeadingSettings,
  },
};
