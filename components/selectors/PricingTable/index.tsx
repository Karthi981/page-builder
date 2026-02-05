import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React from 'react';
import ContentEditable from 'react-contenteditable';

import { PricingTableSettings } from './PricingTableSettings';

export type PricingTableProps = {
  heading: string;
  subheading: string;
  primaryName: string;
  primaryPrice: string;
  primaryDesc: string;
  primaryCta: string;
  secondaryName: string;
  secondaryPrice: string;
  secondaryDesc: string;
  secondaryCta: string;
  background: Record<'r' | 'g' | 'b' | 'a', number>;
  borderColor: Record<'r' | 'g' | 'b' | 'a', number>;
  padding: number;
  radius: number;
  shadow: number;
  headingColor: Record<'r' | 'g' | 'b' | 'a', number>;
  subheadingColor: Record<'r' | 'g' | 'b' | 'a', number>;
  cardBg: Record<'r' | 'g' | 'b' | 'a', number>;
  highlightCardBg: Record<'r' | 'g' | 'b' | 'a', number>;
  cardHeadingColor: Record<'r' | 'g' | 'b' | 'a', number>;
  cardTextColor: Record<'r' | 'g' | 'b' | 'a', number>;
  buttonBg: Record<'r' | 'g' | 'b' | 'a', number>;
  buttonTextColor: Record<'r' | 'g' | 'b' | 'a', number>;
};

const defaultProps: PricingTableProps = {
  heading: 'Pricing that scales with momentum',
  subheading: 'Start small, grow with the same toolkit.',
  primaryName: 'Launch',
  primaryPrice: '$39/mo',
  primaryDesc: 'For new offers, experiments, and rapid landing tests.',
  primaryCta: 'Choose Launch',
  secondaryName: 'Scale',
  secondaryPrice: '$89/mo',
  secondaryDesc: 'For teams shipping weekly with shared libraries.',
  secondaryCta: 'Choose Scale',
  background: { r: 255, g: 255, b: 255, a: 1 },
  borderColor: { r: 229, g: 231, b: 235, a: 1 },
  padding: 32,
  radius: 18,
  shadow: 5,
  headingColor: { r: 15, g: 23, b: 42, a: 1 },
  subheadingColor: { r: 75, g: 85, b: 99, a: 1 },
  cardBg: { r: 249, g: 250, b: 251, a: 1 },
  highlightCardBg: { r: 243, g: 244, b: 246, a: 1 },
  cardHeadingColor: { r: 17, g: 24, b: 39, a: 1 },
  cardTextColor: { r: 75, g: 85, b: 99, a: 1 },
  buttonBg: { r: 17, g: 24, b: 39, a: 1 },
  buttonTextColor: { r: 255, g: 255, b: 255, a: 1 },
};

export const PricingTable: UserComponent<Partial<PricingTableProps>> = (
  props,
) => {
  const {
    connectors: { connect },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const {
    heading,
    subheading,
    primaryName,
    primaryPrice,
    primaryDesc,
    primaryCta,
    secondaryName,
    secondaryPrice,
    secondaryDesc,
    secondaryCta,
    background,
    borderColor,
    padding,
    radius,
    shadow,
    headingColor,
    subheadingColor,
    cardBg,
    highlightCardBg,
    cardHeadingColor,
    cardTextColor,
    buttonBg,
    buttonTextColor,
  } = { ...defaultProps, ...props };

  const rgba = (c?: Record<'r' | 'g' | 'b' | 'a', number>) =>
    c ? `rgba(${Object.values(c)})` : undefined;

  const plans = [
    {
      name: primaryName,
      price: primaryPrice,
      desc: primaryDesc,
      cta: primaryCta,
      highlight: false,
    },
    {
      name: secondaryName,
      price: secondaryPrice,
      desc: secondaryDesc,
      cta: secondaryCta,
      highlight: true,
    },
  ];

  return (
    <div
      className="w-full"
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      style={{
        backgroundColor: rgba(background) || '#ffffff',
        border: `1px solid ${rgba(borderColor) || '#e5e7eb'}`,
        borderRadius: `${radius}px`,
        padding: `${padding}px`,
        boxShadow:
          shadow === 0
            ? 'none'
            : `0 18px 48px rgba(0,0,0,${Math.min(0.25, shadow / 100)})`,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <ContentEditable
          html={heading}
          disabled={!enabled}
          tagName="h3"
          onChange={(e) => {
            setProp((prop: Record<string, any>) => {
              prop.heading = e.target.value;
            }, 300);
          }}
          style={{
            color: rgba(headingColor) || '#0f172a',
            fontSize: '28px',
            lineHeight: 1.3,
            fontWeight: 700,
            margin: '0 0 8px',
          }}
        />
        <ContentEditable
          html={subheading}
          disabled={!enabled}
          tagName="p"
          onChange={(e) => {
            setProp((prop: Record<string, any>) => {
              prop.subheading = e.target.value;
            }, 300);
          }}
          style={{
            color: rgba(subheadingColor) || '#4b5563',
            fontSize: '15px',
            margin: 0,
          }}
        />
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '18px',
        }}
      >
        {plans.map((plan, idx) => (
          <div
            key={idx}
            style={{
              border: '1px solid #e5e7eb',
              borderRadius: '14px',
              padding: '20px',
              backgroundColor: plan.highlight
                ? rgba(highlightCardBg) || '#f3f4f6'
                : rgba(cardBg) || '#f9fafb',
              boxShadow: plan.highlight
                ? '0 15px 35px rgba(0,0,0,0.05)'
                : 'none',
            }}
          >
            <div style={{ marginBottom: '12px' }}>
              <ContentEditable
                html={plan.name}
                disabled={!enabled}
                tagName="p"
                onChange={(e) => {
                  const next = e.target.value;
                  setProp((prop: Record<string, any>) => {
                    if (idx === 0) prop.primaryName = next;
                    if (idx === 1) prop.secondaryName = next;
                  }, 300);
                }}
                style={{
                  color: rgba(subheadingColor) || '#6b7280',
                  margin: 0,
                  fontSize: '13px',
                }}
              />
              <ContentEditable
                html={plan.price}
                disabled={!enabled}
                tagName="h4"
                onChange={(e) => {
                  const next = e.target.value;
                  setProp((prop: Record<string, any>) => {
                    if (idx === 0) prop.primaryPrice = next;
                    if (idx === 1) prop.secondaryPrice = next;
                  }, 300);
                }}
                style={{
                  color: rgba(cardHeadingColor) || '#111827',
                  fontSize: '24px',
                  margin: '4px 0',
                }}
              />
              <ContentEditable
                html={plan.desc}
                disabled={!enabled}
                tagName="p"
                onChange={(e) => {
                  const next = e.target.value;
                  setProp((prop: Record<string, any>) => {
                    if (idx === 0) prop.primaryDesc = next;
                    if (idx === 1) prop.secondaryDesc = next;
                  }, 300);
                }}
                style={{
                  color: rgba(cardTextColor) || '#4b5563',
                  fontSize: '14px',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              />
            </div>
            <button
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '10px',
                backgroundColor: rgba(buttonBg) || '#111827',
                color: rgba(buttonTextColor) || '#ffffff',
                border: `1px solid ${rgba(buttonBg) || '#111827'}`,
                fontWeight: 600,
              }}
            >
              <ContentEditable
                html={plan.cta}
                disabled={!enabled}
                tagName="span"
                onChange={(e) => {
                  const next = e.target.value;
                  setProp((prop: Record<string, any>) => {
                    if (idx === 0) prop.primaryCta = next;
                    if (idx === 1) prop.secondaryCta = next;
                  }, 300);
                }}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

PricingTable.craft = {
  displayName: 'Pricing',
  props: defaultProps,
  related: {
    toolbar: PricingTableSettings,
  },
};
