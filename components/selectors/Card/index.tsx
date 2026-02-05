'use client';

import { useNode, useEditor } from '@craftjs/core';
import React from 'react';
import ContentEditable from 'react-contenteditable';
import { styled } from 'styled-components';

import { CardSettings } from './CardSettings';

export interface CardProps {
  // Image
  imageUrl?: string;
  imageHeight?: number;
  imageObjectFit?: 'cover' | 'contain' | 'fill' | 'none';

  // Title
  title?: string;
  titleFontSize?: number;
  titleColor?: { r: number; g: number; b: number; a: number };
  titleFontWeight?: string;

  // Description
  description?: string;
  descriptionFontSize?: number;
  descriptionColor?: { r: number; g: number; b: number; a: number };

  // Button
  buttonText?: string;
  buttonBackground?: { r: number; g: number; b: number; a: number };
  buttonTextColor?: { r: number; g: number; b: number; a: number };
  buttonRadius?: number;
  showButton?: boolean;

  // Card Styles
  background?: { r: number; g: number; b: number; a: number };
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: { r: number; g: number; b: number; a: number };
  padding?: [number, number, number, number];
  margin?: [number, number, number, number];
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';

  // Hover Styles
  hoverBackground?: { r: number; g: number; b: number; a: number };
  hoverShadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hoverScale?: number;
  hoverBorderColor?: { r: number; g: number; b: number; a: number };

  // Transitions
  transitionDuration?: number;
  transitionEasing?: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';
}

const getShadow = (shadow: string) => {
  switch (shadow) {
    case 'sm':
      return '0 1px 2px 0 rgb(0 0 0 / 0.05)';
    case 'md':
      return '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)';
    case 'lg':
      return '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)';
    case 'xl':
      return '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)';
    default:
      return 'none';
  }
};

const CardWrapper = styled.div<{
  $background: string;
  $hoverBackground: string;
  $borderRadius: number;
  $borderWidth: number;
  $borderColor: string;
  $hoverBorderColor: string;
  $padding: string;
  $margin: string;
  $shadow: string;
  $hoverShadow: string;
  $hoverScale: number;
  $transitionDuration: number;
  $transitionEasing: string;
}>`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: ${({ $background }) => $background};
  border-radius: ${({ $borderRadius }) => $borderRadius}px;
  border: ${({ $borderWidth, $borderColor }) =>
    `${$borderWidth}px solid ${$borderColor}`};
  padding: ${({ $padding }) => $padding};
  margin: ${({ $margin }) => $margin};
  box-shadow: ${({ $shadow }) => $shadow};
  transition: ${({ $transitionDuration, $transitionEasing }) =>
    `all ${$transitionDuration}ms ${$transitionEasing}`};
  cursor: pointer;

  &:hover {
    background-color: ${({ $hoverBackground }) => $hoverBackground};
    box-shadow: ${({ $hoverShadow }) => $hoverShadow};
    transform: ${({ $hoverScale }) => `scale(${$hoverScale})`};
    border-color: ${({ $hoverBorderColor }) => $hoverBorderColor};
  }
`;

const CardImage = styled.div<{
  $imageUrl: string;
  $imageHeight: number;
  $imageObjectFit: string;
  $borderRadius: number;
}>`
  width: 100%;
  height: ${({ $imageHeight }) => $imageHeight}px;
  background-image: ${({ $imageUrl }) => `url(${$imageUrl})`};
  background-size: ${({ $imageObjectFit }) => $imageObjectFit};
  background-position: center;
  background-repeat: no-repeat;
  border-radius: ${({ $borderRadius }) =>
    `${$borderRadius}px ${$borderRadius}px 0 0`};
  margin: -${({ $borderRadius }) => $borderRadius}px;
  margin-bottom: 16px;
  width: calc(100% + ${({ $borderRadius }) => $borderRadius * 2}px);
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

const CardButton = styled.button<{
  $background: string;
  $textColor: string;
  $radius: number;
  $transitionDuration: number;
  $transitionEasing: string;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  margin-top: 8px;
  background-color: ${({ $background }) => $background};
  color: ${({ $textColor }) => $textColor};
  border: none;
  border-radius: ${({ $radius }) => $radius}px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: ${({ $transitionDuration, $transitionEasing }) =>
    `all ${$transitionDuration}ms ${$transitionEasing}`};
  align-self: flex-start;

  &:hover {
    filter: brightness(1.1);
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    background-color: rgba(59, 130, 246, 0.9);
  }
`;

export const Card = (props: CardProps) => {
  const {
    imageUrl = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop',
    imageHeight = 200,
    imageObjectFit = 'cover',
    title = 'Card Title',
    titleFontSize = 20,
    titleColor = { r: 31, g: 41, b: 55, a: 1 },
    titleFontWeight = '700',
    description = 'This is a description for the card component. You can edit this text inline.',
    descriptionFontSize = 14,
    descriptionColor = { r: 107, g: 114, b: 128, a: 1 },
    buttonText = 'Learn More',
    buttonBackground = { r: 59, g: 130, b: 246, a: 1 },
    buttonTextColor = { r: 255, g: 255, b: 255, a: 1 },
    buttonRadius = 6,
    showButton = true,
    background = { r: 255, g: 255, b: 255, a: 1 },
    borderRadius = 12,
    borderWidth = 1,
    borderColor = { r: 229, g: 231, b: 235, a: 1 },
    padding = [16, 16, 16, 16],
    margin = [0, 0, 0, 0],
    shadow = 'md',
    hoverBackground = { r: 255, g: 255, b: 255, a: 1 },
    hoverShadow = 'lg',
    hoverScale = 1.02,
    hoverBorderColor = { r: 59, g: 130, b: 246, a: 1 },
    transitionDuration = 200,
    transitionEasing = 'ease-out',
  } = props;

  const {
    connectors: { connect },
    setProp,
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const toRgba = (color: { r: number; g: number; b: number; a: number }) =>
    `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;

  return (
    <CardWrapper
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      $background={toRgba(background)}
      $hoverBackground={toRgba(hoverBackground)}
      $borderRadius={borderRadius}
      $borderWidth={borderWidth}
      $borderColor={toRgba(borderColor)}
      $hoverBorderColor={toRgba(hoverBorderColor)}
      $padding={`${padding[0]}px ${padding[1]}px ${padding[2]}px ${padding[3]}px`}
      $margin={`${margin[0]}px ${margin[1]}px ${margin[2]}px ${margin[3]}px`}
      $shadow={getShadow(shadow)}
      $hoverShadow={getShadow(hoverShadow)}
      $hoverScale={hoverScale}
      $transitionDuration={transitionDuration}
      $transitionEasing={transitionEasing}
    >
      {imageUrl && (
        <CardImage
          $imageUrl={imageUrl}
          $imageHeight={imageHeight}
          $imageObjectFit={imageObjectFit}
          $borderRadius={borderRadius}
        />
      )}

      <CardContent>
        <ContentEditable
          html={title}
          disabled={!enabled}
          onChange={(e) => {
            setProp((prop: CardProps) => (prop.title = e.target.value), 500);
          }}
          tagName="div"
          style={{
            fontSize: `${titleFontSize}px`,
            color: toRgba(titleColor),
            fontWeight: titleFontWeight,
            lineHeight: 1.3,
            outline: 'none',
          }}
        />

        <ContentEditable
          html={description}
          disabled={!enabled}
          onChange={(e) => {
            setProp(
              (prop: CardProps) => (prop.description = e.target.value),
              500,
            );
          }}
          tagName="div"
          style={{
            fontSize: `${descriptionFontSize}px`,
            color: toRgba(descriptionColor),
            lineHeight: 1.6,
            outline: 'none',
          }}
        />

        {showButton && (
          <CardButton
            $background={toRgba(buttonBackground)}
            $textColor={toRgba(buttonTextColor)}
            $radius={buttonRadius}
            $transitionDuration={transitionDuration}
            $transitionEasing={transitionEasing}
          >
            <ContentEditable
              html={buttonText}
              disabled={!enabled}
              onChange={(e) => {
                setProp(
                  (prop: CardProps) => (prop.buttonText = e.target.value),
                  500,
                );
              }}
              tagName="span"
              style={{ outline: 'none' }}
            />
          </CardButton>
        )}
      </CardContent>
    </CardWrapper>
  );
};

Card.craft = {
  displayName: 'Card',
  props: {
    imageUrl:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop',
    imageHeight: 200,
    imageObjectFit: 'cover',
    title: 'Card Title',
    titleFontSize: 20,
    titleColor: { r: 31, g: 41, b: 55, a: 1 },
    titleFontWeight: '700',
    description:
      'This is a description for the card component. You can edit this text inline.',
    descriptionFontSize: 14,
    descriptionColor: { r: 107, g: 114, b: 128, a: 1 },
    buttonText: 'Learn More',
    buttonBackground: { r: 59, g: 130, b: 246, a: 1 },
    buttonTextColor: { r: 255, g: 255, b: 255, a: 1 },
    buttonRadius: 6,
    showButton: true,
    background: { r: 255, g: 255, b: 255, a: 1 },
    borderRadius: 12,
    borderWidth: 1,
    borderColor: { r: 229, g: 231, b: 235, a: 1 },
    padding: [16, 16, 16, 16],
    margin: [0, 0, 0, 0],
    shadow: 'md',
    hoverBackground: { r: 255, g: 255, b: 255, a: 1 },
    hoverShadow: 'lg',
    hoverScale: 1.02,
    hoverBorderColor: { r: 59, g: 130, b: 246, a: 1 },
    transitionDuration: 200,
    transitionEasing: 'ease-out',
  },
  related: {
    toolbar: CardSettings,
  },
};
