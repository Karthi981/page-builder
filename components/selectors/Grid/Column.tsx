'use client';

import React from 'react';
import { useNode, useEditor } from '@craftjs/core';
import { styled } from 'styled-components';
import { ColumnSettings } from './ColumnSettings';

interface ColumnProps {
  // Sizing
  width?: string;
  minHeight?: string;

  // Alignment
  verticalAlign?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  horizontalAlign?: 'flex-start' | 'center' | 'flex-end' | 'stretch';

  // Spacing
  padding?: string[];

  // Background
  background?: {
    r: number | string;
    g: number | string;
    b: number | string;
    a: number | string;
  };

  // Border
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: {
    r: number;
    g: number;
    b: number;
    a: number;
  };

  children?: React.ReactNode;
}

const ColumnLabel = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  background: #10b981;
  color: white;
  font-size: 9px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 0 0 4px 0;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
  z-index: 10;
`;

const ColumnWrapper = styled.div<{
  $width: string;
  $minHeight: string;
  $padding: string;
  $background: string;
  $verticalAlign: string;
  $horizontalAlign: string;
  $borderRadius: number;
  $borderWidth: number;
  $borderColor: string;
  $isEditing: boolean;
  $isEmpty: boolean;
}>`
  display: flex;
  flex-direction: column;
  width: ${({ $width }) => $width};
  min-height: ${({ $minHeight }) => $minHeight};
  padding: ${({ $padding }) => $padding};
  background-color: ${({ $background }) => $background};
  justify-content: ${({ $verticalAlign }) => $verticalAlign};
  align-items: ${({ $horizontalAlign }) => $horizontalAlign};
  border-radius: ${({ $borderRadius }) => $borderRadius}px;
  border: ${({ $borderWidth, $borderColor, $isEditing, $isEmpty }) =>
    $borderWidth > 0
      ? `${$borderWidth}px solid ${$borderColor}`
      : $isEditing && $isEmpty
        ? '2px dashed #d1d5db'
        : 'none'};
  position: relative;
  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;

  ${({ $isEditing }) =>
    $isEditing &&
    `
    &:hover {
      border-color: #3b82f6 !important;
    }

    &:hover > ${ColumnLabel} {
      opacity: 1;
    }
  `}
`;

const EmptyPlaceholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: #9ca3af;
  font-size: 12px;
  text-align: center;
  flex: 1;
  min-height: 80px;

  &:hover {
    color: #3b82f6;
  }
`;

export function Column(props: ColumnProps) {
  const {
    width = '100%',
    minHeight = '100px',
    verticalAlign = 'flex-start',
    horizontalAlign = 'stretch',
    padding = ['16', '16', '16', '16'],
    background = { r: 255, g: 255, b: 255, a: 0 },
    borderRadius = 0,
    borderWidth = 0,
    borderColor = { r: 0, g: 0, b: 0, a: 1 },
    children,
  } = props;

  const {
    connectors: { connect, drag },
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const backgroundColor = background
    ? `rgba(${background.r}, ${background.g}, ${background.b}, ${background.a})`
    : 'transparent';

  const borderColorValue = borderColor
    ? `rgba(${borderColor.r}, ${borderColor.g}, ${borderColor.b}, ${borderColor.a})`
    : 'transparent';

  const paddingValue = Array.isArray(padding)
    ? `${padding[0]}px ${padding[1]}px ${padding[2]}px ${padding[3]}px`
    : padding;

  const hasChildren = React.Children.count(children) > 0;

  return (
    <ColumnWrapper
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $width={width}
      $minHeight={minHeight}
      $padding={paddingValue}
      $background={backgroundColor}
      $verticalAlign={verticalAlign}
      $horizontalAlign={horizontalAlign}
      $borderRadius={borderRadius}
      $borderWidth={borderWidth}
      $borderColor={borderColorValue}
      $isEditing={enabled}
      $isEmpty={!hasChildren}
    >
      {enabled && <ColumnLabel>Column</ColumnLabel>}
      {hasChildren ? (
        children
      ) : enabled ? (
        <EmptyPlaceholder>+ Add Element</EmptyPlaceholder>
      ) : null}
    </ColumnWrapper>
  );
}

Column.craft = {
  displayName: 'Column',
  props: {
    width: '100%',
    minHeight: '100px',
    verticalAlign: 'flex-start',
    horizontalAlign: 'stretch',
    padding: ['16', '16', '16', '16'],
    background: { r: 255, g: 255, b: 255, a: 0 },
    borderRadius: 0,
    borderWidth: 0,
    borderColor: { r: 0, g: 0, b: 0, a: 1 },
  },
  related: {
    toolbar: ColumnSettings,
  },
  rules: {
    canDrag: () => true,
    canMoveIn: () => true,
  },
};
