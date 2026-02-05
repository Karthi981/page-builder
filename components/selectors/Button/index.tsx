import { UserComponent, useNode } from '@craftjs/core';
import cx from 'classnames';
import React from 'react';
import { styled } from 'styled-components';

import { ButtonSettings } from './ButtonSettings';

import { Text } from '../Text';

type ButtonProps = {
  background?: Record<'r' | 'g' | 'b' | 'a', number>;
  color?: Record<'r' | 'g' | 'b' | 'a', number>;
  buttonStyle?: string;
  variant?: 'solid' | 'outline' | 'ghost';
  widthMode?: 'auto' | 'full' | 'custom';
  customWidth?: string;
  paddingX?: number;
  paddingY?: number;
  radius?: number;
  borderWidth?: number;
  borderColor?: Record<'r' | 'g' | 'b' | 'a', number>;
  margin?: number[];
  text?: string;
  textComponent?: React.ComponentType;
};

// N.B: Alias required StyledComponent props for Transient Props; https://styled-components.com/docs/api#transient-props
type StyledButtonProps = {
  $background?: Record<'r' | 'g' | 'b' | 'a', number>;
  $variant?: 'solid' | 'outline' | 'ghost';
  $widthMode?: 'auto' | 'full' | 'custom';
  $customWidth?: string;
  $paddingX?: number;
  $paddingY?: number;
  $radius?: number;
  $borderWidth?: number;
  $borderColor?: Record<'r' | 'g' | 'b' | 'a', number>;
  $margin?: number[];
};

const StyledButton = styled.button<StyledButtonProps>`
  width: ${(props) => {
    if (props.$widthMode === 'full') return '100%';
    if (props.$widthMode === 'custom') return props.$customWidth || 'auto';
    return 'auto';
  }};
  padding: ${(props) => `${props.$paddingY ?? 8}px ${props.$paddingX ?? 16}px`};
  border-radius: ${(props) => `${props.$radius ?? 6}px`};
  border-style: solid;
  border-width: ${(props) => `${props.$borderWidth ?? 2}px`};
  background: ${(props) => {
    if (props.$variant === 'solid' && props.$background) {
      return `rgba(${Object.values(props.$background)})`;
    }
    return 'transparent';
  }};
  border-color: ${(props) => {
    if (props.$variant === 'ghost') return 'transparent';
    if (props.$borderColor) {
      return `rgba(${Object.values(props.$borderColor)})`;
    }
    if (props.$variant === 'outline' || props.$variant === 'solid') {
      if (props.$background) return `rgba(${Object.values(props.$background)})`;
    }
    return 'transparent';
  }};
  margin: ${({ $margin }) =>
    $margin
      ? `${$margin[0]}px ${$margin[1]}px ${$margin[2]}px ${$margin[3]}px`
      : '0'};
`;

export const Button: UserComponent<ButtonProps> = ({
  text,
  textComponent,
  color,
  buttonStyle,
  variant,
  widthMode,
  customWidth,
  paddingX,
  paddingY,
  radius,
  borderWidth,
  borderColor,
  background,
  margin,
}: ButtonProps) => {
  const {
    connectors: { connect },
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  const convertColor = (colorValue?: Record<'r' | 'g' | 'b' | 'a', number>) => {
    if (!colorValue) return undefined;
    return {
      r: String(colorValue.r),
      g: String(colorValue.g),
      b: String(colorValue.b),
      a: String(colorValue.a),
    };
  };

  return (
    <StyledButton
      ref={(dom) => {
        if (dom) {
          connect(dom);
        }
      }}
      className={cx([
        'transition',
        {
          'shadow-lg':
            (variant || (buttonStyle === 'full' ? 'solid' : 'outline')) ===
            'solid',
        },
      ])}
      $variant={variant || (buttonStyle === 'full' ? 'solid' : 'outline')}
      $widthMode={widthMode}
      $customWidth={customWidth}
      $paddingX={paddingX}
      $paddingY={paddingY}
      $radius={radius}
      $borderWidth={borderWidth}
      $borderColor={borderColor}
      $background={background}
      $margin={margin}
    >
      <Text
        {...textComponent}
        tagName="span"
        text={text}
        color={convertColor(color)}
      />
    </StyledButton>
  );
};

Button.craft = {
  displayName: 'Button',
  props: {
    background: { r: 255, g: 255, b: 255, a: 0.5 },
    color: { r: 92, g: 90, b: 90, a: 1 },
    buttonStyle: 'full',
    variant: 'solid',
    widthMode: 'auto',
    customWidth: '200px',
    paddingX: 16,
    paddingY: 8,
    radius: 10,
    borderWidth: 2,
    borderColor: { r: 255, g: 255, b: 255, a: 0.5 },
    text: 'Button',
    margin: [5, 0, 5, 0],
    textComponent: Text.craft.props as unknown as React.ComponentType,
  },
  related: {
    toolbar: ButtonSettings,
  },
};
