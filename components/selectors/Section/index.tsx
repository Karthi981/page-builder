'use client';

import React from 'react';
import { useNode, useEditor } from '@craftjs/core';
import { styled } from 'styled-components';
import { SectionSettings } from './SectionSettings';

export interface SectionProps {
  // Layout
  contentWidth?: 'full' | 'boxed';
  boxedMaxWidth?: number;
  gap?: number;

  // Sizing
  minHeight?: number;
  height?: string;

  // Spacing
  padding?: string[];
  margin?: string[];

  // Background
  background?: {
    r: number;
    g: number;
    b: number;
    a: number;
  };
  backgroundImageUrl?: string;
  backgroundImageSize?: string;
  backgroundImagePosition?: string;
  backgroundImageRepeat?: string;

  // Content
  children?: React.ReactNode;
}

const SectionLabel = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  background: #3b82f6;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 0 0 4px 0;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
  z-index: 10;
`;

const SectionWrapper = styled.div<{
  $contentWidth: 'full' | 'boxed';
  $background: string;
  $backgroundImage?: string;
  $backgroundSize?: string;
  $backgroundPosition?: string;
  $backgroundRepeat?: string;
  $minHeight: number;
  $height: string;
  $padding: string;
  $margin: string;
}>`
  position: relative;
  width: 100%;
  min-height: ${({ $minHeight }) => $minHeight}px;
  height: ${({ $height }) => $height};
  background-color: ${({ $background }) => $background};
  background-image: ${({ $backgroundImage }) =>
    $backgroundImage ? `url(${$backgroundImage})` : 'none'};
  background-size: ${({ $backgroundSize }) => $backgroundSize || 'cover'};
  background-position: ${({ $backgroundPosition }) =>
    $backgroundPosition || 'center'};
  background-repeat: ${({ $backgroundRepeat }) =>
    $backgroundRepeat || 'no-repeat'};
  padding: ${({ $padding }) => $padding};
  margin: ${({ $margin }) => $margin};

  &:hover > ${SectionLabel} {
    opacity: 1;
  }
`;

const EmptyColumnPlaceholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100px;
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  background: rgba(59, 130, 246, 0.05);
  color: #9ca3af;
  font-size: 12px;
  text-align: center;
  padding: 16px;
  flex: 1;

  &:hover {
    border-color: #3b82f6;
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
  }
`;

// Section is now a simple canvas container - children are dropped directly into it
export const Section = (props: SectionProps) => {
  const {
    contentWidth = 'full',
    minHeight = 100,
    height = 'auto',
    padding = ['40', '20', '40', '20'],
    margin = ['0', '0', '0', '0'],
    background = { r: 255, g: 255, b: 255, a: 1 },
    backgroundImageUrl,
    backgroundImageSize = 'cover',
    backgroundImagePosition = 'center',
    backgroundImageRepeat = 'no-repeat',
    children,
  } = props;

  const {
    connectors: { connect, drag },
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const backgroundColor = `rgba(${background.r}, ${background.g}, ${background.b}, ${background.a})`;
  const paddingValue = `${padding[0]}px ${padding[1]}px ${padding[2]}px ${padding[3]}px`;
  const marginValue = `${margin[0]}px ${margin[1]}px ${margin[2]}px ${margin[3]}px`;

  const hasChildren = React.Children.count(children) > 0;

  return (
    <SectionWrapper
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $contentWidth={contentWidth}
      $background={backgroundColor}
      $backgroundImage={backgroundImageUrl}
      $backgroundSize={backgroundImageSize}
      $backgroundPosition={backgroundImagePosition}
      $backgroundRepeat={backgroundImageRepeat}
      $minHeight={minHeight}
      $height={height}
      $padding={paddingValue}
      $margin={marginValue}
    >
      {enabled && <SectionLabel>Section</SectionLabel>}
      {hasChildren ? (
        children
      ) : enabled ? (
        <EmptyColumnPlaceholder>
          Drop elements here (Rows, Columns, or any widget)
        </EmptyColumnPlaceholder>
      ) : null}
    </SectionWrapper>
  );
};

Section.craft = {
  displayName: 'Section',
  props: {
    contentWidth: 'full',
    boxedMaxWidth: 1200,
    gap: 20,
    minHeight: 100,
    height: 'auto',
    padding: ['40', '20', '40', '20'],
    margin: ['0', '0', '0', '0'],
    background: { r: 255, g: 255, b: 255, a: 1 },
    backgroundImageUrl: '',
    backgroundImageSize: 'cover',
    backgroundImagePosition: 'center',
    backgroundImageRepeat: 'no-repeat',
  },
  rules: {
    canDrag: () => true,
    canMoveIn: () => true,
  },
  related: {
    toolbar: SectionSettings,
  },
};
