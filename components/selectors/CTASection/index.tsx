'use client';

import React from 'react';
import { useNode, useEditor } from '@craftjs/core';
import styled from 'styled-components';
import { CTASectionSettings } from './CTASectionSettings';

interface ColorValue {
  r: number;
  g: number;
  b: number;
  a: number;
}

interface SpacingValue {
  top: string;
  right: string;
  bottom: string;
  left: string;
}

export interface CTASectionProps {
  layout: 'horizontal' | 'centered' | 'split';
  background: ColorValue;
  backgroundType: 'solid' | 'gradient';
  gradientStart: ColorValue;
  gradientEnd: ColorValue;
  gradientAngle: number;
  padding: SpacingValue;
  margin: SpacingValue;
  minHeight: string;
  maxWidth: string;
  borderRadius: string;
  borderWidth: string;
  borderColor: ColorValue;
  shadow: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  gap: string;
  children?: React.ReactNode;
  advanced: {
    customCSS?: string;
    zIndex?: number;
    opacity?: number;
    customClasses?: string;
    anchorId?: string;
  };
}

const toRgba = (color: ColorValue) =>
  `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;

const shadowMap = {
  none: 'none',
  sm: '0 1px 2px rgba(0,0,0,0.05)',
  md: '0 4px 6px -1px rgba(0,0,0,0.1)',
  lg: '0 10px 15px -3px rgba(0,0,0,0.1)',
  xl: '0 25px 50px -12px rgba(0,0,0,0.25)',
};

interface StyledCTAProps {
  $layout: 'horizontal' | 'centered' | 'split';
  $backgroundType: 'solid' | 'gradient';
  $background: ColorValue;
  $gradientStart: ColorValue;
  $gradientEnd: ColorValue;
  $gradientAngle: number;
  $padding: SpacingValue;
  $margin: SpacingValue;
  $minHeight: string;
  $borderRadius: string;
  $borderWidth: string;
  $borderColor: ColorValue;
  $shadow: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  $gap: string;
  $opacity?: number;
  $zIndex?: number;
  $customCSS?: string;
}

const CTALabel = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  background: #f59e0b;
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

const CTAWrapper = styled.section<StyledCTAProps>`
  position: relative;
  width: 100%;
  min-height: ${(props) => props.$minHeight};
  padding: ${(props) =>
    `${props.$padding.top} ${props.$padding.right} ${props.$padding.bottom} ${props.$padding.left}`};
  margin: ${(props) =>
    `${props.$margin.top} ${props.$margin.right} ${props.$margin.bottom} ${props.$margin.left}`};
  border-radius: ${(props) => props.$borderRadius};
  border: ${(props) => props.$borderWidth} solid
    ${(props) => toRgba(props.$borderColor)};
  box-shadow: ${(props) => shadowMap[props.$shadow]};
  opacity: ${(props) => (props.$opacity ?? 100) / 100};
  z-index: ${(props) => props.$zIndex ?? 'auto'};
  display: flex;
  flex-direction: ${(props) =>
    props.$layout === 'centered' ? 'column' : 'row'};
  flex-wrap: wrap;
  align-items: center;
  justify-content: ${(props) =>
    props.$layout === 'split' ? 'space-between' : 'center'};
  gap: ${(props) => props.$gap};
  text-align: ${(props) => (props.$layout === 'centered' ? 'center' : 'left')};

  ${(props) => {
    if (props.$backgroundType === 'gradient') {
      return `background: linear-gradient(${props.$gradientAngle}deg, ${toRgba(props.$gradientStart)}, ${toRgba(props.$gradientEnd)});`;
    }
    return `background: ${toRgba(props.$background)};`;
  }}

  &:hover > ${CTALabel} {
    opacity: 1;
  }

  ${(props) => props.$customCSS || ''}
`;

const ContentArea = styled.div<{ $maxWidth: string; $isEmpty: boolean; $isEditing: boolean }>`
  max-width: ${(props) => props.$maxWidth};
  flex: 1;
  min-width: 280px;
  min-height: 80px;
  display: flex;
  flex-direction: column;
  
  ${(props) => props.$isEmpty && props.$isEditing && `
    border: 2px dashed #d1d5db;
    border-radius: 8px;
    background: rgba(245, 158, 11, 0.05);
  `}
`;

const EmptyPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: #9ca3af;
  font-size: 14px;
  text-align: center;
  flex: 1;
  min-height: 80px;

  span {
    margin-top: 8px;
    font-size: 12px;
    color: #d1d5db;
  }
`;

const defaultProps: CTASectionProps = {
  layout: 'horizontal',
  background: { r: 248, g: 250, b: 252, a: 1 },
  backgroundType: 'solid',
  gradientStart: { r: 99, g: 102, b: 241, a: 1 },
  gradientEnd: { r: 168, g: 85, b: 247, a: 1 },
  gradientAngle: 135,
  padding: { top: '48px', right: '32px', bottom: '48px', left: '32px' },
  margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
  minHeight: 'auto',
  maxWidth: '800px',
  borderRadius: '16px',
  borderWidth: '1px',
  borderColor: { r: 229, g: 231, b: 235, a: 1 },
  shadow: 'md',
  gap: '24px',
  advanced: {
    opacity: 100,
    zIndex: 0,
    customClasses: '',
    anchorId: '',
    customCSS: '',
  },
};

export const CTASection = (props: Partial<CTASectionProps>) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const {
    layout,
    background,
    backgroundType,
    gradientStart,
    gradientEnd,
    gradientAngle,
    padding,
    margin,
    minHeight,
    maxWidth,
    borderRadius,
    borderWidth,
    borderColor,
    shadow,
    gap,
    children,
    advanced,
  } = { ...defaultProps, ...props };

  const hasChildren = React.Children.count(children) > 0;

  return (
    <CTAWrapper
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $layout={layout}
      $backgroundType={backgroundType}
      $background={background}
      $gradientStart={gradientStart}
      $gradientEnd={gradientEnd}
      $gradientAngle={gradientAngle}
      $padding={padding}
      $margin={margin}
      $minHeight={minHeight}
      $borderRadius={borderRadius}
      $borderWidth={borderWidth}
      $borderColor={borderColor}
      $shadow={shadow}
      $gap={gap}
      $opacity={advanced.opacity}
      $zIndex={advanced.zIndex}
      $customCSS={advanced.customCSS}
      className={advanced.customClasses}
      id={advanced.anchorId || undefined}
    >
      {enabled && <CTALabel>CTA Section</CTALabel>}
      <ContentArea 
        $maxWidth={maxWidth}
        $isEmpty={!hasChildren}
        $isEditing={enabled}
      >
        {hasChildren ? (
          children
        ) : enabled ? (
          <EmptyPlaceholder>
            + Drop elements here
            <span>Add headings, text, buttons...</span>
          </EmptyPlaceholder>
        ) : null}
      </ContentArea>
    </CTAWrapper>
  );
};

CTASection.craft = {
  displayName: 'CTA Section',
  props: defaultProps,
  rules: {
    canDrag: () => true,
    canMoveIn: () => true,
  },
  related: {
    toolbar: CTASectionSettings,
  },
};
