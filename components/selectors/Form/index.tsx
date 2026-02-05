'use client';

import { useNode } from '@craftjs/core';
import React from 'react';
import { FormSettings } from './FormSettings';

interface FormProps {
  layout?: 'vertical' | 'horizontal';
  gap?: number;
  padding?: string;
  margin?: string;
  borderColor?: {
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
  borderRadius?: number;
}

function getFormStyles(props: FormProps) {
  const borderColor = props.borderColor
    ? `rgba(${props.borderColor.r}, ${props.borderColor.g}, ${props.borderColor.b}, ${props.borderColor.a})`
    : '#e0e0e0';
  const background = props.background
    ? `rgba(${props.background.r}, ${props.background.g}, ${props.background.b}, ${props.background.a})`
    : '#fff';

  return {
    display: 'flex',
    flexDirection: (props.layout === 'horizontal' ? 'row' : 'column') as any,
    gap: props.gap || 16,
    padding: props.padding || '20px',
    margin: props.margin || '0',
    border: `1px solid ${borderColor}`,
    background,
    borderRadius: props.borderRadius || 0,
  };
}

export function Form(props: FormProps) {
  const { connectors: { connect, drag } } = useNode();
  const styles = getFormStyles(props);

  return (
    <form ref={(ref) => { if (ref) connect(drag(ref)); }} style={styles}>
      <div style={{ fontSize: '14px', color: '#999' }}>
        Add form fields here (nest Input, Button components)
      </div>
    </form>
  );
}

Form.craft = {
  displayName: 'Form',
  defaultProps: {
    layout: 'vertical',
    gap: 16,
    padding: '20px',
    margin: '0 0 16px 0',
    borderColor: { r: 224, g: 224, b: 224, a: 1 },
    background: { r: 255, g: 255, b: 255, a: 1 },
    borderRadius: 4,
  },
  related: {
    toolbar: FormSettings,
  },
  rules: {
    canMoveIn: () => true,
  },
};
