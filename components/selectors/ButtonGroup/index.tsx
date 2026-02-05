'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import ContentEditable from 'react-contenteditable';
import { ButtonGroupSettings } from './ButtonGroupSettings';

interface ColorValue {
  r: number;
  g: number;
  b: number;
  a: number;
}

interface ButtonItem {
  id: string;
  text: string;
  link: string;
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
}

export interface ButtonGroupProps {
  buttons: ButtonItem[];
  gap: string;
  alignment: 'left' | 'center' | 'right' | 'space-between';
  direction: 'horizontal' | 'vertical';
  primaryBackground: ColorValue;
  primaryColor: ColorValue;
  secondaryBackground: ColorValue;
  secondaryColor: ColorValue;
  outlineBorderColor: ColorValue;
  outlineColor: ColorValue;
  ghostColor: ColorValue;
  fontSize: string;
  padding: string;
  borderRadius: string;
  hoverScale: number;
  transitionDuration: number;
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

const alignmentMap = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
  'space-between': 'space-between',
};

interface GroupContainerProps {
  $gap: string;
  $alignment: 'left' | 'center' | 'right' | 'space-between';
  $direction: 'horizontal' | 'vertical';
  $opacity?: number;
  $zIndex?: number;
  $customCSS?: string;
}

const GroupContainer = styled.div<GroupContainerProps>`
  display: flex;
  flex-wrap: wrap;
  flex-direction: ${(props) =>
    props.$direction === 'vertical' ? 'column' : 'row'};
  gap: ${(props) => props.$gap};
  justify-content: ${(props) => alignmentMap[props.$alignment]};
  align-items: ${(props) =>
    props.$direction === 'vertical' ? 'stretch' : 'center'};
  opacity: ${(props) => (props.$opacity ?? 100) / 100};
  z-index: ${(props) => props.$zIndex ?? 'auto'};
  ${(props) => props.$customCSS || ''}
`;

interface StyledButtonProps {
  $variant: 'primary' | 'secondary' | 'outline' | 'ghost';
  $primaryBackground: ColorValue;
  $primaryColor: ColorValue;
  $secondaryBackground: ColorValue;
  $secondaryColor: ColorValue;
  $outlineBorderColor: ColorValue;
  $outlineColor: ColorValue;
  $ghostColor: ColorValue;
  $fontSize: string;
  $padding: string;
  $borderRadius: string;
  $hoverScale: number;
  $transitionDuration: number;
}

const StyledButton = styled.a<StyledButtonProps>`
  display: inline-block;
  text-decoration: none;
  font-size: ${(props) => props.$fontSize};
  padding: ${(props) => props.$padding};
  border-radius: ${(props) => props.$borderRadius};
  cursor: pointer;
  transition: all ${(props) => props.$transitionDuration}ms ease;
  text-align: center;
  font-weight: 500;

  ${(props) => {
    switch (props.$variant) {
      case 'primary':
        return `
          background: ${toRgba(props.$primaryBackground)};
          color: ${toRgba(props.$primaryColor)};
          border: 2px solid transparent;
        `;
      case 'secondary':
        return `
          background: ${toRgba(props.$secondaryBackground)};
          color: ${toRgba(props.$secondaryColor)};
          border: 2px solid transparent;
        `;
      case 'outline':
        return `
          background: transparent;
          color: ${toRgba(props.$outlineColor)};
          border: 2px solid ${toRgba(props.$outlineBorderColor)};
        `;
      case 'ghost':
        return `
          background: transparent;
          color: ${toRgba(props.$ghostColor)};
          border: 2px solid transparent;
        `;
      default:
        return '';
    }
  }}

  &:hover {
    transform: scale(${(props) => props.$hoverScale});
  }

  [contenteditable] {
    outline: none;
    min-width: 20px;
  }
`;

const ButtonText = styled.span`
  display: inline-block;
  min-width: 20px;
`;

const defaultButtons: ButtonItem[] = [
  { id: '1', text: 'Get Started', link: '#', variant: 'primary' },
  { id: '2', text: 'Learn More', link: '#', variant: 'outline' },
];

export const ButtonGroup = ({
  buttons = defaultButtons,
  gap = '12px',
  alignment = 'left',
  direction = 'horizontal',
  primaryBackground = { r: 59, g: 130, b: 246, a: 1 },
  primaryColor = { r: 255, g: 255, b: 255, a: 1 },
  secondaryBackground = { r: 107, g: 114, b: 128, a: 1 },
  secondaryColor = { r: 255, g: 255, b: 255, a: 1 },
  outlineBorderColor = { r: 59, g: 130, b: 246, a: 1 },
  outlineColor = { r: 59, g: 130, b: 246, a: 1 },
  ghostColor = { r: 59, g: 130, b: 246, a: 1 },
  fontSize = '16px',
  padding = '12px 24px',
  borderRadius = '8px',
  hoverScale = 1.02,
  transitionDuration = 200,
  advanced = {
    opacity: 100,
    zIndex: 0,
    customClasses: '',
    anchorId: '',
    customCSS: '',
  },
}: Partial<ButtonGroupProps>) => {
  const {
    connectors: { connect, drag },
    actions: { setProp },
    selected,
  } = useNode((state) => ({
    selected: state.events.selected,
  }));

  const updateButtonText = (id: string, text: string) => {
    setProp((p: ButtonGroupProps) => {
      p.buttons = buttons.map((btn) =>
        btn.id === id ? { ...btn, text } : btn,
      );
    });
  };

  return (
    <GroupContainer
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $gap={gap}
      $alignment={alignment}
      $direction={direction}
      $opacity={advanced.opacity}
      $zIndex={advanced.zIndex}
      $customCSS={advanced.customCSS}
      className={advanced.customClasses}
      id={advanced.anchorId || undefined}
    >
      {buttons.map((button) => (
        <StyledButton
          key={button.id}
          href={button.link}
          onClick={(e) => e.preventDefault()}
          $variant={button.variant}
          $primaryBackground={primaryBackground}
          $primaryColor={primaryColor}
          $secondaryBackground={secondaryBackground}
          $secondaryColor={secondaryColor}
          $outlineBorderColor={outlineBorderColor}
          $outlineColor={outlineColor}
          $ghostColor={ghostColor}
          $fontSize={fontSize}
          $padding={padding}
          $borderRadius={borderRadius}
          $hoverScale={hoverScale}
          $transitionDuration={transitionDuration}
        >
          {selected ? (
            <ContentEditable
              html={button.text}
              disabled={false}
              onChange={(e) => updateButtonText(button.id, e.target.value)}
              tagName="span"
            />
          ) : (
            <ButtonText>{button.text}</ButtonText>
          )}
        </StyledButton>
      ))}
    </GroupContainer>
  );
};

ButtonGroup.craft = {
  displayName: 'Button Group',
  props: {
    buttons: defaultButtons,
    gap: '12px',
    alignment: 'left',
    direction: 'horizontal',
    primaryBackground: { r: 59, g: 130, b: 246, a: 1 },
    primaryColor: { r: 255, g: 255, b: 255, a: 1 },
    secondaryBackground: { r: 107, g: 114, b: 128, a: 1 },
    secondaryColor: { r: 255, g: 255, b: 255, a: 1 },
    outlineBorderColor: { r: 59, g: 130, b: 246, a: 1 },
    outlineColor: { r: 59, g: 130, b: 246, a: 1 },
    ghostColor: { r: 59, g: 130, b: 246, a: 1 },
    fontSize: '16px',
    padding: '12px 24px',
    borderRadius: '8px',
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
    toolbar: ButtonGroupSettings,
  },
};
