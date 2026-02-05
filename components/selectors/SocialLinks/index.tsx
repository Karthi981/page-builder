'use client';

import { useNode } from '@craftjs/core';
import React from 'react';
import styled from 'styled-components';
import { AdvancedSettings } from '../../editor/PropertyControls';
import { SocialLinksSettings } from './SocialLinksSettings';

type ColorValue = { r: number; g: number; b: number; a: number };

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
}

interface SocialLinksProps {
  links?: SocialLink[];
  iconSize?: string;
  iconColor?: ColorValue;
  iconBackground?: ColorValue;
  iconBorderRadius?: string;
  gap?: string;
  hoverColor?: ColorValue;
  hoverBackground?: ColorValue;
  hoverScale?: number;
  transitionDuration?: number;
  alignment?: 'left' | 'center' | 'right';
  advanced?: AdvancedSettings;
}

const Container = styled.div<{
  $alignment?: string;
  $gap?: string;
  $opacity?: number;
}>`
  display: flex;
  flex-wrap: wrap;
  gap: ${(props) => props.$gap || '12px'};
  justify-content: ${(props) =>
    props.$alignment === 'center'
      ? 'center'
      : props.$alignment === 'right'
        ? 'flex-end'
        : 'flex-start'};
  opacity: ${(props) => (props.$opacity ?? 100) / 100};
`;

const SocialIcon = styled.a<{
  $iconSize?: string;
  $iconColor?: ColorValue;
  $iconBackground?: ColorValue;
  $iconBorderRadius?: string;
  $hoverColor?: ColorValue;
  $hoverBackground?: ColorValue;
  $hoverScale?: number;
  $transitionDuration?: number;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${(props) => props.$iconSize || '44px'};
  height: ${(props) => props.$iconSize || '44px'};
  border-radius: ${(props) => props.$iconBorderRadius || '50%'};
  background: ${(props) =>
    props.$iconBackground
      ? `rgba(${props.$iconBackground.r}, ${props.$iconBackground.g}, ${props.$iconBackground.b}, ${props.$iconBackground.a})`
      : 'rgba(0, 0, 0, 0.05)'};
  color: ${(props) =>
    props.$iconColor
      ? `rgba(${props.$iconColor.r}, ${props.$iconColor.g}, ${props.$iconColor.b}, ${props.$iconColor.a})`
      : '#374151'};
  font-size: calc(${(props) => props.$iconSize || '44px'} * 0.45);
  text-decoration: none;
  transition: all ${(props) => props.$transitionDuration || 200}ms ease;
  cursor: pointer;

  &:hover {
    transform: scale(${(props) => props.$hoverScale || 1.1});
    ${(props) =>
      props.$hoverBackground &&
      `
      background: rgba(${props.$hoverBackground.r}, ${props.$hoverBackground.g}, ${props.$hoverBackground.b}, ${props.$hoverBackground.a});
    `}
    ${(props) =>
      props.$hoverColor &&
      `
      color: rgba(${props.$hoverColor.r}, ${props.$hoverColor.g}, ${props.$hoverColor.b}, ${props.$hoverColor.a});
    `}
  }

  svg {
    width: 50%;
    height: 50%;
  }
`;

const defaultLinks: SocialLink[] = [
  { id: '1', platform: 'Facebook', url: '#', icon: '📘' },
  { id: '2', platform: 'Twitter', url: '#', icon: '🐦' },
  { id: '3', platform: 'Instagram', url: '#', icon: '📷' },
  { id: '4', platform: 'LinkedIn', url: '#', icon: '💼' },
];

export function SocialLinks(props: SocialLinksProps) {
  const {
    connectors: { connect, drag },
  } = useNode();

  const links = props.links || defaultLinks;

  return (
    <Container
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $alignment={props.alignment}
      $gap={props.gap}
      $opacity={props.advanced?.opacity}
      id={props.advanced?.anchorId || undefined}
      className={props.advanced?.customClasses || undefined}
    >
      {links.map((link) => (
        <SocialIcon
          key={link.id}
          href={link.url || '#'}
          target="_blank"
          rel="noopener noreferrer"
          $iconSize={props.iconSize}
          $iconColor={props.iconColor}
          $iconBackground={props.iconBackground}
          $iconBorderRadius={props.iconBorderRadius}
          $hoverColor={props.hoverColor}
          $hoverBackground={props.hoverBackground}
          $hoverScale={props.hoverScale}
          $transitionDuration={props.transitionDuration}
          title={link.platform}
          dangerouslySetInnerHTML={{ __html: link.icon }}
        />
      ))}
    </Container>
  );
}

SocialLinks.craft = {
  displayName: 'Social Links',
  props: {
    links: defaultLinks,
    iconSize: '44px',
    iconColor: { r: 55, g: 65, b: 81, a: 1 },
    iconBackground: { r: 0, g: 0, b: 0, a: 0.05 },
    iconBorderRadius: '50%',
    gap: '12px',
    hoverColor: { r: 255, g: 255, b: 255, a: 1 },
    hoverBackground: { r: 59, g: 130, b: 246, a: 1 },
    hoverScale: 1.1,
    transitionDuration: 200,
    alignment: 'center',
    advanced: {
      opacity: 100,
      zIndex: 0,
      customClasses: '',
      anchorId: '',
      customCSS: '',
    },
  },
  related: {
    toolbar: SocialLinksSettings,
  },
};
