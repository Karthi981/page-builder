'use client';

import React from 'react';
import { useNode, useEditor } from '@craftjs/core';
import { styled } from 'styled-components';
import { FlexboxSettings } from './FlexboxSettings';

interface FlexboxProps {
  // Layout
  gap?: number;
  direction?: 'row' | 'column';
  wrap?: 'wrap' | 'nowrap';

  // Alignment
  justifyContent?: string;
  alignItems?: string;

  // Spacing
  padding?: string[];
  margin?: string[];

  // Sizing
  width?: string;
  minHeight?: string;

  // Background
  background?: {
    r: number | string;
    g: number | string;
    b: number | string;
    a: number | string;
  };

  children?: React.ReactNode;
}

const FlexboxLabel = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  background: #8b5cf6;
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

const FlexboxWrapper = styled.div<{
  $gap: number;
  $direction: string;
  $wrap: string;
  $justifyContent: string;
  $alignItems: string;
  $padding: string;
  $margin: string;
  $width: string;
  $minHeight: string;
  $background: string;
  $isEditing: boolean;
  $isEmpty: boolean;
}>`
  display: flex;
  flex-direction: ${({ $direction }) => $direction};
  flex-wrap: ${({ $wrap }) => $wrap};
  gap: ${({ $gap }) => $gap}px;
  justify-content: ${({ $justifyContent }) => $justifyContent};
  align-items: ${({ $alignItems }) => $alignItems};
  padding: ${({ $padding }) => $padding};
  margin: ${({ $margin }) => $margin};
  width: ${({ $width }) => $width};
  min-height: ${({ $minHeight }) => $minHeight};
  background-color: ${({ $background }) => $background};
  position: relative;
  border: ${({ $isEditing, $isEmpty }) =>
    $isEditing && $isEmpty ? '2px dashed #d1d5db' : 'none'};
  border-radius: 4px;
  transition: border-color 0.15s ease;

  ${({ $isEditing }) =>
    $isEditing &&
    `
    &:hover {
      border-color: #3b82f6;
    }

    &:hover > ${FlexboxLabel} {
      opacity: 1;
    }
  `}
`;

const EmptyPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  color: #9ca3af;
  font-size: 12px;
  text-align: center;
  flex: 1;
  min-height: 120px;

  span {
    margin-top: 8px;
    font-size: 10px;
    color: #d1d5db;
  }
`;

export function Flexbox(props: FlexboxProps) {
  const {
    gap = 16,
    direction = 'row',
    wrap = 'wrap',
    justifyContent = 'flex-start',
    alignItems = 'stretch',
    padding = ['20', '20', '20', '20'],
    margin = ['0', '0', '0', '0'],
    width = '100%',
    minHeight = '100px',
    background = { r: 255, g: 255, b: 255, a: 0 },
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

  const paddingValue = Array.isArray(padding)
    ? `${padding[0]}px ${padding[1]}px ${padding[2]}px ${padding[3]}px`
    : padding;

  const marginValue = Array.isArray(margin)
    ? `${margin[0]}px ${margin[1]}px ${margin[2]}px ${margin[3]}px`
    : margin;

  const hasChildren = React.Children.count(children) > 0;

  return (
    <FlexboxWrapper
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $gap={gap}
      $direction={direction}
      $wrap={wrap}
      $justifyContent={justifyContent}
      $alignItems={alignItems}
      $padding={paddingValue}
      $margin={marginValue}
      $width={width}
      $minHeight={minHeight}
      $background={backgroundColor}
      $isEditing={enabled}
      $isEmpty={!hasChildren}
    >
      {enabled && <FlexboxLabel>Flexbox</FlexboxLabel>}
      {hasChildren ? (
        children
      ) : enabled ? (
        <EmptyPlaceholder>
          + Drop Elements Here
          <span>Flexible container with row/column direction</span>
        </EmptyPlaceholder>
      ) : null}
    </FlexboxWrapper>
  );
}

Flexbox.craft = {
  displayName: 'Flexbox',
  props: {
    gap: 16,
    direction: 'row',
    wrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    padding: ['20', '20', '20', '20'],
    margin: ['0', '0', '0', '0'],
    width: '100%',
    minHeight: '100px',
    background: { r: 255, g: 255, b: 255, a: 0 },
  },
  related: {
    toolbar: FlexboxSettings,
  },
  rules: {
    canDrag: () => true,
    canMoveIn: () => true,
  },
};
