'use client';

import React from 'react';
import { useNode, useEditor } from '@craftjs/core';
import styled from 'styled-components';
import { FooterSectionSettings } from './FooterSectionSettings';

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

export interface FooterSectionProps {
  background: ColorValue;
  padding: SpacingValue;
  margin: SpacingValue;
  maxWidth: string;
  borderTopWidth: string;
  borderTopColor: ColorValue;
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

interface StyledFooterProps {
  $background: ColorValue;
  $padding: SpacingValue;
  $margin: SpacingValue;
  $maxWidth: string;
  $borderTopWidth: string;
  $borderTopColor: ColorValue;
  $gap: string;
  $opacity?: number;
  $zIndex?: number;
  $customCSS?: string;
}

const FooterLabel = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  background: #10b981;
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

const FooterWrapper = styled.footer<StyledFooterProps>`
  position: relative;
  width: 100%;
  background: ${(props) => toRgba(props.$background)};
  padding: ${(props) =>
    `${props.$padding.top} ${props.$padding.right} ${props.$padding.bottom} ${props.$padding.left}`};
  margin: ${(props) =>
    `${props.$margin.top} ${props.$margin.right} ${props.$margin.bottom} ${props.$margin.left}`};
  border-top: ${(props) => props.$borderTopWidth} solid
    ${(props) => toRgba(props.$borderTopColor)};
  opacity: ${(props) => (props.$opacity ?? 100) / 100};
  z-index: ${(props) => props.$zIndex ?? 'auto'};

  &:hover > ${FooterLabel} {
    opacity: 1;
  }

  ${(props) => props.$customCSS || ''}
`;

const FooterContainer = styled.div<{
  $maxWidth: string;
  $gap: string;
  $isEmpty: boolean;
  $isEditing: boolean;
}>`
  max-width: ${(props) => props.$maxWidth};
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  gap: ${(props) => props.$gap};
  min-height: 100px;

  ${(props) =>
    props.$isEmpty &&
    props.$isEditing &&
    `
    border: 2px dashed #d1d5db;
    border-radius: 8px;
    background: rgba(16, 185, 129, 0.05);
  `}

  @media (max-width: 768px) {
    flex-direction: column;
  }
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
  min-height: 100px;
  width: 100%;

  span {
    margin-top: 8px;
    font-size: 12px;
    color: #d1d5db;
  }
`;

const defaultProps: FooterSectionProps = {
  background: { r: 249, g: 250, b: 251, a: 1 },
  padding: { top: '48px', right: '24px', bottom: '48px', left: '24px' },
  margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
  maxWidth: '1200px',
  borderTopWidth: '1px',
  borderTopColor: { r: 229, g: 231, b: 235, a: 1 },
  gap: '32px',
  advanced: {
    opacity: 100,
    zIndex: 0,
    customClasses: '',
    anchorId: '',
    customCSS: '',
  },
};

export const FooterSection = (props: Partial<FooterSectionProps>) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const {
    background,
    padding,
    margin,
    maxWidth,
    borderTopWidth,
    borderTopColor,
    gap,
    children,
    advanced,
  } = { ...defaultProps, ...props };

  const hasChildren = React.Children.count(children) > 0;

  return (
    <FooterWrapper
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $background={background}
      $padding={padding}
      $margin={margin}
      $maxWidth={maxWidth}
      $borderTopWidth={borderTopWidth}
      $borderTopColor={borderTopColor}
      $gap={gap}
      $opacity={advanced.opacity}
      $zIndex={advanced.zIndex}
      $customCSS={advanced.customCSS}
      className={advanced.customClasses}
      id={advanced.anchorId || undefined}
    >
      {enabled && <FooterLabel>Footer Section</FooterLabel>}
      <FooterContainer
        $maxWidth={maxWidth}
        $gap={gap}
        $isEmpty={!hasChildren}
        $isEditing={enabled}
      >
        {hasChildren ? (
          children
        ) : enabled ? (
          <EmptyPlaceholder>
            + Drop elements here
            <span>Add containers, text, links, social icons...</span>
          </EmptyPlaceholder>
        ) : null}
      </FooterContainer>
    </FooterWrapper>
  );
};

FooterSection.craft = {
  displayName: 'Footer Section',
  props: defaultProps,
  rules: {
    canDrag: () => true,
    canMoveIn: () => true,
  },
  related: {
    toolbar: FooterSectionSettings,
  },
};
