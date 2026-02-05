'use client';

import { useNode } from '@craftjs/core';
import React from 'react';
import { HeadingSettings } from './HeadingSettings';

interface HeadingProps {
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  text?: string;
  fontSize?: number;
  fontWeight?: string;
  textAlign?: string;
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
  padding?: string;
  margin?: string;
  lineHeight?: number;
  letterSpacing?: number;
}

function getHeadingStyles(props: HeadingProps) {
  const sizeMap = { h1: 48, h2: 40, h3: 32, h4: 24, h5: 20, h6: 16 };
  const color = props.color
    ? `rgba(${props.color.r}, ${props.color.g}, ${props.color.b}, ${props.color.a})`
    : '#000';
  const background = props.background
    ? `rgba(${props.background.r}, ${props.background.g}, ${props.background.b}, ${props.background.a})`
    : 'transparent';

  return {
    fontSize: props.fontSize || sizeMap[props.level || 'h2'] || 32,
    fontWeight: props.fontWeight || '700',
    textAlign: (props.textAlign || 'left') as any,
    color,
    background,
    padding: props.padding || '0',
    margin: props.margin || '0',
    lineHeight: props.lineHeight || 1.2,
    letterSpacing: props.letterSpacing || 0,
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

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    actions.setProp((innerProps: any) => {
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
    },
    props.text || 'Heading Text',
  );
}

Heading.craft = {
  displayName: 'Heading',
  defaultProps: {
    level: 'h2',
    text: 'Heading Text',
    fontSize: 40,
    fontWeight: '700',
    textAlign: 'left',
    color: { r: 0, g: 0, b: 0, a: 1 },
    background: { r: 255, g: 255, b: 255, a: 0 },
    padding: '0',
    margin: '0 0 16px 0',
    lineHeight: 1.2,
    letterSpacing: 0,
  },
  related: {
    toolbar: HeadingSettings,
  },
};
