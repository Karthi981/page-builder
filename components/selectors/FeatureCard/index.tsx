'use client';

import { useNode } from '@craftjs/core';
import React from 'react';
import styled from 'styled-components';
import { AdvancedSettings } from '../../editor/PropertyControls';
import { FeatureCardSettings } from './FeatureCardSettings';

type ColorValue = { r: number; g: number; b: number; a: number };

interface FeatureCardProps {
  icon?: string;
  title?: string;
  description?: string;
  iconSize?: string;
  iconColor?: ColorValue;
  iconBackground?: ColorValue;
  titleColor?: ColorValue;
  descriptionColor?: ColorValue;
  background?: ColorValue;
  padding?: { top: string; right: string; bottom: string; left: string };
  borderRadius?: string;
  shadow?: number;
  textAlign?: 'left' | 'center' | 'right';
  hoverScale?: number;
  transitionDuration?: number;
  advanced?: AdvancedSettings;
}

const Card = styled.div<{
  $background?: ColorValue;
  $padding?: { top: string; right: string; bottom: string; left: string };
  $borderRadius?: string;
  $shadow?: number;
  $textAlign?: string;
  $opacity?: number;
  $hoverScale?: number;
  $transitionDuration?: number;
}>`
  display: flex;
  flex-direction: column;
  align-items: ${(props) =>
    props.$textAlign === 'center'
      ? 'center'
      : props.$textAlign === 'right'
        ? 'flex-end'
        : 'flex-start'};
  text-align: ${(props) => props.$textAlign || 'center'};
  background: ${(props) =>
    props.$background
      ? `rgba(${props.$background.r}, ${props.$background.g}, ${props.$background.b}, ${props.$background.a})`
      : 'white'};
  padding: ${(props) =>
    props.$padding
      ? `${props.$padding.top} ${props.$padding.right} ${props.$padding.bottom} ${props.$padding.left}`
      : '32px'};
  border-radius: ${(props) => props.$borderRadius || '12px'};
  box-shadow: ${(props) =>
    props.$shadow
      ? `0 ${props.$shadow}px ${props.$shadow * 2}px rgba(0, 0, 0, 0.1)`
      : 'none'};
  opacity: ${(props) => (props.$opacity ?? 100) / 100};
  transition: all ${(props) => props.$transitionDuration || 300}ms ease;

  &:hover {
    transform: scale(${(props) => props.$hoverScale || 1});
  }
`;

const IconWrapper = styled.div<{
  $iconSize?: string;
  $iconColor?: ColorValue;
  $iconBackground?: ColorValue;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${(props) => props.$iconSize || '64px'};
  height: ${(props) => props.$iconSize || '64px'};
  border-radius: 12px;
  background: ${(props) =>
    props.$iconBackground
      ? `rgba(${props.$iconBackground.r}, ${props.$iconBackground.g}, ${props.$iconBackground.b}, ${props.$iconBackground.a})`
      : 'rgba(59, 130, 246, 0.1)'};
  color: ${(props) =>
    props.$iconColor
      ? `rgba(${props.$iconColor.r}, ${props.$iconColor.g}, ${props.$iconColor.b}, ${props.$iconColor.a})`
      : '#3b82f6'};
  font-size: 28px;
  margin-bottom: 16px;
`;

const Title = styled.div<{ $color?: ColorValue }>`
  font-size: 20px;
  font-weight: 700;
  color: ${(props) =>
    props.$color
      ? `rgba(${props.$color.r}, ${props.$color.g}, ${props.$color.b}, ${props.$color.a})`
      : '#1f2937'};
  margin-bottom: 8px;
  outline: none;
  min-width: 100px;
`;

const Description = styled.div<{ $color?: ColorValue }>`
  font-size: 15px;
  line-height: 1.6;
  color: ${(props) =>
    props.$color
      ? `rgba(${props.$color.r}, ${props.$color.g}, ${props.$color.b}, ${props.$color.a})`
      : '#6b7280'};
  outline: none;
  min-width: 100px;
`;

export function FeatureCard(props: FeatureCardProps) {
  const {
    connectors: { connect, drag },
    selected,
    actions,
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  const handleTitleChange = (e: React.FocusEvent<HTMLDivElement>) => {
    actions.setProp((p: FeatureCardProps) => {
      p.title = e.target.textContent || 'Feature Title';
    });
  };

  const handleDescriptionChange = (e: React.FocusEvent<HTMLDivElement>) => {
    actions.setProp((p: FeatureCardProps) => {
      p.description = e.target.textContent || 'Feature description';
    });
  };

  return (
    <Card
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $background={props.background}
      $padding={props.padding}
      $borderRadius={props.borderRadius}
      $shadow={props.shadow}
      $textAlign={props.textAlign}
      $opacity={props.advanced?.opacity}
      $hoverScale={props.hoverScale}
      $transitionDuration={props.transitionDuration}
      id={props.advanced?.anchorId || undefined}
      className={props.advanced?.customClasses || undefined}
    >
      <IconWrapper
        $iconSize={props.iconSize}
        $iconColor={props.iconColor}
        $iconBackground={props.iconBackground}
        dangerouslySetInnerHTML={{ __html: props.icon || '⭐' }}
      />
      <Title
        $color={props.titleColor}
        contentEditable={selected}
        suppressContentEditableWarning
        onBlur={handleTitleChange}
      >
        {props.title || 'Feature Title'}
      </Title>
      <Description
        $color={props.descriptionColor}
        contentEditable={selected}
        suppressContentEditableWarning
        onBlur={handleDescriptionChange}
      >
        {props.description ||
          'A brief description of this amazing feature that your product offers.'}
      </Description>
    </Card>
  );
}

FeatureCard.craft = {
  displayName: 'Feature Card',
  props: {
    icon: '⚡',
    title: 'Feature Title',
    description:
      'A brief description of this amazing feature that your product offers.',
    iconSize: '64px',
    iconColor: { r: 59, g: 130, b: 246, a: 1 },
    iconBackground: { r: 59, g: 130, b: 246, a: 0.1 },
    titleColor: { r: 31, g: 41, b: 55, a: 1 },
    descriptionColor: { r: 107, g: 114, b: 128, a: 1 },
    background: { r: 255, g: 255, b: 255, a: 1 },
    padding: { top: '32px', right: '24px', bottom: '32px', left: '24px' },
    borderRadius: '12px',
    shadow: 4,
    textAlign: 'center',
    hoverScale: 1.02,
    transitionDuration: 200,
    advanced: {
      opacity: 100,
      zIndex: 0,
      customClasses: '',
      anchorId: '',
      customCSS: '',
    },
  },
  related: {
    toolbar: FeatureCardSettings,
  },
};
