'use client';

import React from 'react';
import { useNode, useEditor } from '@craftjs/core';
import styled from 'styled-components';
import { HeroSectionSettings } from './HeroSectionSettings';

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

export interface HeroSectionProps {
  layout: 'centered' | 'left-aligned' | 'split';
  background: ColorValue;
  backgroundType: 'solid' | 'gradient' | 'image';
  gradientStart: ColorValue;
  gradientEnd: ColorValue;
  gradientAngle: number;
  backgroundImage: string;
  backgroundOverlay: ColorValue;
  padding: SpacingValue;
  margin: SpacingValue;
  minHeight: string;
  maxWidth: string;
  borderRadius: string;
  borderWidth: string;
  borderColor: ColorValue;
  shadow: 'none' | 'sm' | 'md' | 'lg' | 'xl';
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

interface StyledHeroProps {
  $layout: 'centered' | 'left-aligned' | 'split';
  $backgroundType: 'solid' | 'gradient' | 'image';
  $background: ColorValue;
  $gradientStart: ColorValue;
  $gradientEnd: ColorValue;
  $gradientAngle: number;
  $backgroundImage: string;
  $backgroundOverlay: ColorValue;
  $padding: SpacingValue;
  $margin: SpacingValue;
  $minHeight: string;
  $maxWidth: string;
  $borderRadius: string;
  $borderWidth: string;
  $borderColor: ColorValue;
  $shadow: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  $opacity?: number;
  $zIndex?: number;
  $customCSS?: string;
}

const HeroLabel = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  background: #6366f1;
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

const HeroWrapper = styled.section<StyledHeroProps>`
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
  overflow: hidden;

  ${(props) => {
    switch (props.$backgroundType) {
      case 'gradient':
        return `background: linear-gradient(${props.$gradientAngle}deg, ${toRgba(props.$gradientStart)}, ${toRgba(props.$gradientEnd)});`;
      case 'image':
        return `
          background-image: url(${props.$backgroundImage});
          background-size: cover;
          background-position: center;
        `;
      default:
        return `background: ${toRgba(props.$background)};`;
    }
  }}

  &:hover > ${HeroLabel} {
    opacity: 1;
  }

  ${(props) => props.$customCSS || ''}
`;

const Overlay = styled.div<{ $color: ColorValue; $show: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${(props) =>
    props.$show ? toRgba(props.$color) : 'transparent'};
  pointer-events: none;
`;

const ContentContainer = styled.div<{ $layout: string; $maxWidth: string; $isEmpty: boolean; $isEditing: boolean }>`
  position: relative;
  z-index: 1;
  max-width: ${(props) => props.$maxWidth};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: ${(props) =>
    props.$layout === 'centered' ? 'center' : 'flex-start'};
  text-align: ${(props) => (props.$layout === 'centered' ? 'center' : 'left')};
  min-height: 100px;
  width: 100%;
  
  ${(props) => props.$isEmpty && props.$isEditing && `
    border: 2px dashed #d1d5db;
    border-radius: 8px;
    background: rgba(99, 102, 241, 0.05);
  `}
`;

const EmptyPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  color: #9ca3af;
  font-size: 14px;
  text-align: center;
  flex: 1;
  min-height: 120px;
  width: 100%;

  span {
    margin-top: 8px;
    font-size: 12px;
    color: #d1d5db;
  }
`;

const defaultProps: HeroSectionProps = {
  layout: 'centered',
  background: { r: 249, g: 250, b: 251, a: 1 },
  backgroundType: 'solid',
  gradientStart: { r: 99, g: 102, b: 241, a: 1 },
  gradientEnd: { r: 168, g: 85, b: 247, a: 1 },
  gradientAngle: 135,
  backgroundImage: '',
  backgroundOverlay: { r: 0, g: 0, b: 0, a: 0.3 },
  padding: { top: '80px', right: '24px', bottom: '80px', left: '24px' },
  margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
  minHeight: '500px',
  maxWidth: '1200px',
  borderRadius: '0px',
  borderWidth: '0px',
  borderColor: { r: 229, g: 231, b: 235, a: 1 },
  shadow: 'none',
  advanced: {
    opacity: 100,
    zIndex: 0,
    customClasses: '',
    anchorId: '',
    customCSS: '',
  },
};

export const HeroSection = (props: Partial<HeroSectionProps>) => {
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
    backgroundImage,
    backgroundOverlay,
    padding,
    margin,
    minHeight,
    maxWidth,
    borderRadius,
    borderWidth,
    borderColor,
    shadow,
    children,
    advanced,
  } = { ...defaultProps, ...props };

  const hasChildren = React.Children.count(children) > 0;

  return (
    <HeroWrapper
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $layout={layout}
      $backgroundType={backgroundType}
      $background={background}
      $gradientStart={gradientStart}
      $gradientEnd={gradientEnd}
      $gradientAngle={gradientAngle}
      $backgroundImage={backgroundImage}
      $backgroundOverlay={backgroundOverlay}
      $padding={padding}
      $margin={margin}
      $minHeight={minHeight}
      $maxWidth="100%"
      $borderRadius={borderRadius}
      $borderWidth={borderWidth}
      $borderColor={borderColor}
      $shadow={shadow}
      $opacity={advanced.opacity}
      $zIndex={advanced.zIndex}
      $customCSS={advanced.customCSS}
      className={advanced.customClasses}
      id={advanced.anchorId || undefined}
    >
      {enabled && <HeroLabel>Hero Section</HeroLabel>}
      {backgroundType === 'image' && (
        <Overlay $color={backgroundOverlay} $show={backgroundOverlay.a > 0} />
      )}
      <ContentContainer 
        $layout={layout} 
        $maxWidth={maxWidth}
        $isEmpty={!hasChildren}
        $isEditing={enabled}
      >
        {hasChildren ? (
          children
        ) : enabled ? (
          <EmptyPlaceholder>
            + Drop elements here
            <span>Add headings, text, buttons, images...</span>
          </EmptyPlaceholder>
        ) : null}
      </ContentContainer>
    </HeroWrapper>
  );
};

HeroSection.craft = {
  displayName: 'Hero Section',
  props: defaultProps,
  rules: {
    canDrag: () => true,
    canMoveIn: () => true,
  },
  related: {
    toolbar: HeroSectionSettings,
  },
};
