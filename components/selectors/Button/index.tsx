import { UserComponent, useNode } from '@craftjs/core';
import cx from 'classnames';
import React, { useState } from 'react';
import { styled, css } from 'styled-components';

import { ButtonSettings } from './ButtonSettings';
import { AdvancedSettings } from '../../editor/PropertyControls';

type ColorValue = Record<'r' | 'g' | 'b' | 'a', number>;

type ButtonProps = {
  background?: ColorValue;
  color?: ColorValue;
  buttonStyle?: string;
  variant?: 'solid' | 'outline' | 'ghost';
  widthMode?: 'auto' | 'full' | 'custom';
  customWidth?: string;
  padding?: { top: string; right: string; bottom: string; left: string };
  radius?: string;
  borderWidth?: string;
  borderColor?: ColorValue;
  margin?: { top: string; right: string; bottom: string; left: string };
  text?: string;
  fontSize?: string;
  fontWeight?: string;
  // Hover states
  hoverBackground?: ColorValue;
  hoverColor?: ColorValue;
  hoverBorderColor?: ColorValue;
  hoverScale?: number;
  transitionDuration?: number;
  // Icon
  icon?: string;
  iconPosition?: 'left' | 'right';
  // Advanced
  advanced?: AdvancedSettings;
};

type StyledButtonProps = {
  $background?: ColorValue;
  $color?: ColorValue;
  $variant?: 'solid' | 'outline' | 'ghost';
  $widthMode?: 'auto' | 'full' | 'custom';
  $customWidth?: string;
  $padding?: { top: string; right: string; bottom: string; left: string };
  $radius?: string;
  $borderWidth?: string;
  $borderColor?: ColorValue;
  $margin?: { top: string; right: string; bottom: string; left: string };
  $fontSize?: string;
  $fontWeight?: string;
  // Hover
  $hoverBackground?: ColorValue;
  $hoverColor?: ColorValue;
  $hoverBorderColor?: ColorValue;
  $hoverScale?: number;
  $transitionDuration?: number;
  // Advanced
  $opacity?: number;
  $zIndex?: number;
  $isHovered?: boolean;
};

const rgbaColor = (color?: ColorValue) => {
  if (!color) return 'transparent';
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;
};

const StyledButton = styled.button<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  font-family: inherit;

  width: ${(props) => {
    if (props.$widthMode === 'full') return '100%';
    if (props.$widthMode === 'custom') return props.$customWidth || 'auto';
    return 'auto';
  }};

  padding: ${(props) => {
    const p = props.$padding;
    return p ? `${p.top} ${p.right} ${p.bottom} ${p.left}` : '12px 24px';
  }};

  border-radius: ${(props) => props.$radius || '8px'};
  border-style: solid;
  border-width: ${(props) => props.$borderWidth || '2px'};
  font-size: ${(props) => props.$fontSize || '16px'};
  font-weight: ${(props) => props.$fontWeight || '600'};

  background: ${(props) => {
    if (props.$variant === 'solid' && props.$background) {
      return rgbaColor(props.$background);
    }
    return 'transparent';
  }};

  color: ${(props) => rgbaColor(props.$color)};

  border-color: ${(props) => {
    if (props.$variant === 'ghost') return 'transparent';
    if (props.$borderColor) return rgbaColor(props.$borderColor);
    if (props.$variant === 'outline' || props.$variant === 'solid') {
      if (props.$background) return rgbaColor(props.$background);
    }
    return 'transparent';
  }};

  margin: ${(props) => {
    const m = props.$margin;
    return m ? `${m.top} ${m.right} ${m.bottom} ${m.left}` : '0';
  }};

  opacity: ${(props) => (props.$opacity ?? 100) / 100};
  z-index: ${(props) => props.$zIndex ?? 'auto'};
  transition: all ${(props) => props.$transitionDuration || 300}ms ease;

  ${(props) =>
    props.$isHovered &&
    css`
      background: ${() => {
        if (props.$variant === 'solid' && props.$hoverBackground) {
          return rgbaColor(props.$hoverBackground);
        }
        if (props.$variant !== 'solid' && props.$hoverBackground) {
          return rgbaColor(props.$hoverBackground);
        }
        return undefined;
      }};
      color: ${() =>
        props.$hoverColor ? rgbaColor(props.$hoverColor) : undefined};
      border-color: ${() =>
        props.$hoverBorderColor
          ? rgbaColor(props.$hoverBorderColor)
          : undefined};
      transform: scale(${() => props.$hoverScale || 1});
    `}

  &:hover {
    ${(props) =>
      props.$hoverBackground &&
      props.$variant === 'solid' &&
      css`
        background: ${rgbaColor(props.$hoverBackground)};
      `}
    ${(props) =>
      props.$hoverBackground &&
      props.$variant !== 'solid' &&
      css`
        background: ${rgbaColor(props.$hoverBackground)};
      `}
    ${(props) =>
      props.$hoverColor &&
      css`
        color: ${rgbaColor(props.$hoverColor)};
      `}
    ${(props) =>
      props.$hoverBorderColor &&
      css`
        border-color: ${rgbaColor(props.$hoverBorderColor)};
      `}
    ${(props) =>
      props.$hoverScale &&
      css`
        transform: scale(${props.$hoverScale});
      `}
  }
`;

const ButtonText = styled.span`
  pointer-events: none;
`;

export const Button: UserComponent<ButtonProps> = (props: ButtonProps) => {
  const {
    connectors: { connect },
    selected,
    actions,
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  const [isHovered, setIsHovered] = useState(false);

  const handleTextChange = (e: React.FocusEvent<HTMLSpanElement>) => {
    actions.setProp((p: ButtonProps) => {
      p.text = e.target.textContent || 'Button';
    });
  };

  return (
    <StyledButton
      ref={(dom) => {
        if (dom) connect(dom);
      }}
      className={cx(['transition'])}
      $variant={props.variant || 'solid'}
      $widthMode={props.widthMode}
      $customWidth={props.customWidth}
      $padding={props.padding}
      $radius={props.radius}
      $borderWidth={props.borderWidth}
      $borderColor={props.borderColor}
      $background={props.background}
      $color={props.color}
      $margin={props.margin}
      $fontSize={props.fontSize}
      $fontWeight={props.fontWeight}
      $hoverBackground={props.hoverBackground}
      $hoverColor={props.hoverColor}
      $hoverBorderColor={props.hoverBorderColor}
      $hoverScale={props.hoverScale}
      $transitionDuration={props.transitionDuration}
      $opacity={props.advanced?.opacity}
      $zIndex={props.advanced?.zIndex}
      $isHovered={isHovered}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id={props.advanced?.anchorId || undefined}
      type="button"
    >
      {props.icon && props.iconPosition === 'left' && (
        <span dangerouslySetInnerHTML={{ __html: props.icon }} />
      )}
      <ButtonText
        contentEditable={selected}
        suppressContentEditableWarning
        onBlur={handleTextChange}
      >
        {props.text || 'Button'}
      </ButtonText>
      {props.icon && props.iconPosition === 'right' && (
        <span dangerouslySetInnerHTML={{ __html: props.icon }} />
      )}
    </StyledButton>
  );
};

Button.craft = {
  displayName: 'Button',
  props: {
    background: { r: 59, g: 130, b: 246, a: 1 },
    color: { r: 255, g: 255, b: 255, a: 1 },
    variant: 'solid',
    widthMode: 'auto',
    customWidth: '200px',
    padding: { top: '12px', right: '28px', bottom: '12px', left: '28px' },
    radius: '8px',
    borderWidth: '2px',
    borderColor: { r: 59, g: 130, b: 246, a: 1 },
    text: 'Get Started',
    fontSize: '16px',
    fontWeight: '600',
    margin: { top: '8px', right: '0px', bottom: '8px', left: '0px' },
    hoverBackground: { r: 37, g: 99, b: 235, a: 1 },
    hoverColor: { r: 255, g: 255, b: 255, a: 1 },
    hoverBorderColor: { r: 37, g: 99, b: 235, a: 1 },
    hoverScale: 1.02,
    transitionDuration: 200,
    icon: '',
    iconPosition: 'left',
    advanced: {
      opacity: 100,
      zIndex: 0,
      customClasses: '',
      anchorId: '',
      customCSS: '',
    },
  },
  related: {
    toolbar: ButtonSettings,
  },
};
