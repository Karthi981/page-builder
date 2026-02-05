'use client';

import { useNode } from '@craftjs/core';
import React from 'react';
import styled from 'styled-components';
import { AdvancedSettings } from '../../editor/PropertyControls';
import { IconBoxSettings } from './IconBoxSettings';

type ColorValue = { r: number; g: number; b: number; a: number };

interface IconBoxProps {
  icon?: string;
  size?: string;
  iconColor?: ColorValue;
  backgroundColor?: ColorValue;
  borderRadius?: string;
  borderWidth?: string;
  borderColor?: ColorValue;
  shadow?: number;
  hoverScale?: number;
  hoverBackgroundColor?: ColorValue;
  transitionDuration?: number;
  advanced?: AdvancedSettings;
}

const Box = styled.div<{
  $size?: string;
  $iconColor?: ColorValue;
  $backgroundColor?: ColorValue;
  $borderRadius?: string;
  $borderWidth?: string;
  $borderColor?: ColorValue;
  $shadow?: number;
  $opacity?: number;
  $hoverScale?: number;
  $hoverBackgroundColor?: ColorValue;
  $transitionDuration?: number;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${(props) => props.$size || '64px'};
  height: ${(props) => props.$size || '64px'};
  border-radius: ${(props) => props.$borderRadius || '12px'};
  background: ${(props) =>
    props.$backgroundColor
      ? `rgba(${props.$backgroundColor.r}, ${props.$backgroundColor.g}, ${props.$backgroundColor.b}, ${props.$backgroundColor.a})`
      : 'rgba(59, 130, 246, 0.1)'};
  color: ${(props) =>
    props.$iconColor
      ? `rgba(${props.$iconColor.r}, ${props.$iconColor.g}, ${props.$iconColor.b}, ${props.$iconColor.a})`
      : '#3b82f6'};
  border: ${(props) => props.$borderWidth || '0px'} solid
    ${(props) =>
      props.$borderColor
        ? `rgba(${props.$borderColor.r}, ${props.$borderColor.g}, ${props.$borderColor.b}, ${props.$borderColor.a})`
        : 'transparent'};
  box-shadow: ${(props) =>
    props.$shadow
      ? `0 ${props.$shadow}px ${props.$shadow * 2}px rgba(0, 0, 0, 0.1)`
      : 'none'};
  opacity: ${(props) => (props.$opacity ?? 100) / 100};
  transition: all ${(props) => props.$transitionDuration || 200}ms ease;
  font-size: calc(${(props) => props.$size || '64px'} * 0.45);
  flex-shrink: 0;

  &:hover {
    transform: scale(${(props) => props.$hoverScale || 1});
    ${(props) =>
      props.$hoverBackgroundColor &&
      `
      background: rgba(${props.$hoverBackgroundColor.r}, ${props.$hoverBackgroundColor.g}, ${props.$hoverBackgroundColor.b}, ${props.$hoverBackgroundColor.a});
    `}
  }

  svg {
    width: 50%;
    height: 50%;
  }
`;

export function IconBox(props: IconBoxProps) {
  const {
    connectors: { connect, drag },
  } = useNode();

  return (
    <Box
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $size={props.size}
      $iconColor={props.iconColor}
      $backgroundColor={props.backgroundColor}
      $borderRadius={props.borderRadius}
      $borderWidth={props.borderWidth}
      $borderColor={props.borderColor}
      $shadow={props.shadow}
      $opacity={props.advanced?.opacity}
      $hoverScale={props.hoverScale}
      $hoverBackgroundColor={props.hoverBackgroundColor}
      $transitionDuration={props.transitionDuration}
      id={props.advanced?.anchorId || undefined}
      className={props.advanced?.customClasses || undefined}
      dangerouslySetInnerHTML={{ __html: props.icon || '⚡' }}
    />
  );
}

IconBox.craft = {
  displayName: 'Icon Box',
  props: {
    icon: '⚡',
    size: '64px',
    iconColor: { r: 59, g: 130, b: 246, a: 1 },
    backgroundColor: { r: 59, g: 130, b: 246, a: 0.1 },
    borderRadius: '12px',
    borderWidth: '0px',
    borderColor: { r: 59, g: 130, b: 246, a: 0.2 },
    shadow: 0,
    hoverScale: 1.05,
    hoverBackgroundColor: { r: 59, g: 130, b: 246, a: 0.2 },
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
    toolbar: IconBoxSettings,
  },
};
