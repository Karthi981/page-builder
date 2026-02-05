'use client';

import { useNode } from '@craftjs/core';
import React from 'react';
import styled from 'styled-components';
import { AdvancedSettings } from '../../editor/PropertyControls';
import { PricingCardSettings } from './PricingCardSettings';

type ColorValue = { r: number; g: number; b: number; a: number };

interface PricingFeature {
  id: string;
  text: string;
  included: boolean;
}

interface PricingCardProps {
  planName?: string;
  price?: string;
  period?: string;
  description?: string;
  features?: PricingFeature[];
  buttonText?: string;
  buttonLink?: string;
  featured?: boolean;
  featuredLabel?: string;
  // Colors
  background?: ColorValue;
  headerBackground?: ColorValue;
  textColor?: ColorValue;
  priceColor?: ColorValue;
  buttonBackground?: ColorValue;
  buttonTextColor?: ColorValue;
  // Style
  borderRadius?: string;
  shadow?: number;
  padding?: { top: string; right: string; bottom: string; left: string };
  hoverScale?: number;
  transitionDuration?: number;
  advanced?: AdvancedSettings;
}

const Card = styled.div<{
  $background?: ColorValue;
  $borderRadius?: string;
  $shadow?: number;
  $opacity?: number;
  $hoverScale?: number;
  $transitionDuration?: number;
  $featured?: boolean;
}>`
  display: flex;
  flex-direction: column;
  background: ${(props) =>
    props.$background
      ? `rgba(${props.$background.r}, ${props.$background.g}, ${props.$background.b}, ${props.$background.a})`
      : 'white'};
  border-radius: ${(props) => props.$borderRadius || '16px'};
  box-shadow: ${(props) =>
    props.$shadow
      ? `0 ${props.$shadow}px ${props.$shadow * 3}px rgba(0, 0, 0, 0.1)`
      : 'none'};
  opacity: ${(props) => (props.$opacity ?? 100) / 100};
  transition: all ${(props) => props.$transitionDuration || 300}ms ease;
  overflow: hidden;
  position: relative;
  border: ${(props) =>
    props.$featured ? '2px solid #3b82f6' : '1px solid #e5e7eb'};

  &:hover {
    transform: scale(${(props) => props.$hoverScale || 1});
  }
`;

const FeaturedBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
`;

const Header = styled.div<{
  $headerBackground?: ColorValue;
  $padding?: { top: string; right: string; bottom: string; left: string };
}>`
  padding: ${(props) =>
    props.$padding
      ? `${props.$padding.top} ${props.$padding.right} 20px ${props.$padding.left}`
      : '32px 24px 20px 24px'};
  background: ${(props) =>
    props.$headerBackground
      ? `rgba(${props.$headerBackground.r}, ${props.$headerBackground.g}, ${props.$headerBackground.b}, ${props.$headerBackground.a})`
      : 'transparent'};
  text-align: center;
`;

const PlanName = styled.div<{ $textColor?: ColorValue }>`
  font-size: 18px;
  font-weight: 600;
  color: ${(props) =>
    props.$textColor
      ? `rgba(${props.$textColor.r}, ${props.$textColor.g}, ${props.$textColor.b}, ${props.$textColor.a})`
      : '#374151'};
  margin-bottom: 8px;
  outline: none;
`;

const PriceWrapper = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 4px;
`;

const Price = styled.span<{ $priceColor?: ColorValue }>`
  font-size: 48px;
  font-weight: 800;
  color: ${(props) =>
    props.$priceColor
      ? `rgba(${props.$priceColor.r}, ${props.$priceColor.g}, ${props.$priceColor.b}, ${props.$priceColor.a})`
      : '#1f2937'};
  outline: none;
`;

const Period = styled.span<{ $textColor?: ColorValue }>`
  font-size: 15px;
  color: ${(props) =>
    props.$textColor
      ? `rgba(${props.$textColor.r}, ${props.$textColor.g}, ${props.$textColor.b}, ${props.$textColor.a})`
      : '#6b7280'};
`;

const Description = styled.div<{ $textColor?: ColorValue }>`
  font-size: 14px;
  color: ${(props) =>
    props.$textColor
      ? `rgba(${props.$textColor.r}, ${props.$textColor.g}, ${props.$textColor.b}, ${props.$textColor.a})`
      : '#6b7280'};
  margin-top: 8px;
  outline: none;
`;

const Content = styled.div<{
  $padding?: { top: string; right: string; bottom: string; left: string };
}>`
  padding: ${(props) =>
    props.$padding
      ? `20px ${props.$padding.right} ${props.$padding.bottom} ${props.$padding.left}`
      : '20px 24px 32px 24px'};
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
  flex: 1;
`;

const FeatureItem = styled.li<{ $included: boolean; $textColor?: ColorValue }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  font-size: 14px;
  color: ${(props) =>
    props.$included
      ? props.$textColor
        ? `rgba(${props.$textColor.r}, ${props.$textColor.g}, ${props.$textColor.b}, ${props.$textColor.a})`
        : '#374151'
      : '#9ca3af'};
  text-decoration: ${(props) => (props.$included ? 'none' : 'line-through')};

  &::before {
    content: '${(props) => (props.$included ? '✓' : '✗')}';
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: ${(props) => (props.$included ? '#10b981' : '#e5e7eb')};
    color: ${(props) => (props.$included ? 'white' : '#9ca3af')};
    font-size: 11px;
    font-weight: bold;
    flex-shrink: 0;
  }
`;

const Button = styled.button<{
  $buttonBackground?: ColorValue;
  $buttonTextColor?: ColorValue;
}>`
  width: 100%;
  padding: 14px 24px;
  border: none;
  border-radius: 8px;
  background: ${(props) =>
    props.$buttonBackground
      ? `rgba(${props.$buttonBackground.r}, ${props.$buttonBackground.g}, ${props.$buttonBackground.b}, ${props.$buttonBackground.a})`
      : 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'};
  color: ${(props) =>
    props.$buttonTextColor
      ? `rgba(${props.$buttonTextColor.r}, ${props.$buttonTextColor.g}, ${props.$buttonTextColor.b}, ${props.$buttonTextColor.a})`
      : 'white'};
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
`;

export function PricingCard(props: PricingCardProps) {
  const {
    connectors: { connect, drag },
  } = useNode((node) => ({
    selected: node.events.selected,
  }));

  const features = props.features || [
    { id: '1', text: 'Up to 5 users', included: true },
    { id: '2', text: '10GB storage', included: true },
    { id: '3', text: 'Email support', included: true },
    { id: '4', text: 'Priority support', included: false },
  ];

  return (
    <Card
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $background={props.background}
      $borderRadius={props.borderRadius}
      $shadow={props.shadow}
      $opacity={props.advanced?.opacity}
      $hoverScale={props.hoverScale}
      $transitionDuration={props.transitionDuration}
      $featured={props.featured}
      id={props.advanced?.anchorId || undefined}
      className={props.advanced?.customClasses || undefined}
    >
      {props.featured && (
        <FeaturedBadge>{props.featuredLabel || 'Most Popular'}</FeaturedBadge>
      )}

      <Header
        $headerBackground={props.headerBackground}
        $padding={props.padding}
      >
        <PlanName $textColor={props.textColor}>
          {props.planName || 'Pro Plan'}
        </PlanName>
        <PriceWrapper>
          <Price $priceColor={props.priceColor}>{props.price || '$29'}</Price>
          <Period $textColor={props.textColor}>
            {props.period || '/month'}
          </Period>
        </PriceWrapper>
        <Description $textColor={props.textColor}>
          {props.description || 'Perfect for growing businesses'}
        </Description>
      </Header>

      <Content $padding={props.padding}>
        <FeaturesList>
          {features.map((feature) => (
            <FeatureItem
              key={feature.id}
              $included={feature.included}
              $textColor={props.textColor}
            >
              {feature.text}
            </FeatureItem>
          ))}
        </FeaturesList>

        <Button
          $buttonBackground={props.buttonBackground}
          $buttonTextColor={props.buttonTextColor}
        >
          {props.buttonText || 'Get Started'}
        </Button>
      </Content>
    </Card>
  );
}

PricingCard.craft = {
  displayName: 'Pricing Card',
  props: {
    planName: 'Pro Plan',
    price: '$29',
    period: '/month',
    description: 'Perfect for growing businesses',
    features: [
      { id: '1', text: 'Up to 10 users', included: true },
      { id: '2', text: '50GB storage', included: true },
      { id: '3', text: 'Priority email support', included: true },
      { id: '4', text: 'Advanced analytics', included: true },
      { id: '5', text: 'Custom integrations', included: false },
    ],
    buttonText: 'Get Started',
    buttonLink: '#',
    featured: false,
    featuredLabel: 'Most Popular',
    background: { r: 255, g: 255, b: 255, a: 1 },
    headerBackground: { r: 249, g: 250, b: 251, a: 1 },
    textColor: { r: 55, g: 65, b: 81, a: 1 },
    priceColor: { r: 17, g: 24, b: 39, a: 1 },
    buttonBackground: { r: 59, g: 130, b: 246, a: 1 },
    buttonTextColor: { r: 255, g: 255, b: 255, a: 1 },
    borderRadius: '16px',
    shadow: 8,
    padding: { top: '32px', right: '24px', bottom: '32px', left: '24px' },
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
    toolbar: PricingCardSettings,
  },
};
