import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React from 'react';
import { FeatureGridSettings } from './FeatureGridSettings';
import ContentEditable from 'react-contenteditable';

export type FeatureGridProps = {
  heading: string;
  subheading: string;
  featureOneTitle: string;
  featureOneCopy: string;
  featureTwoTitle: string;
  featureTwoCopy: string;
  featureThreeTitle: string;
  featureThreeCopy: string;
  background: Record<'r' | 'g' | 'b' | 'a', number>;
  borderColor: Record<'r' | 'g' | 'b' | 'a', number>;
  padding: number;
  radius: number;
  shadow: number;
  headingColor: Record<'r' | 'g' | 'b' | 'a', number>;
  subheadingColor: Record<'r' | 'g' | 'b' | 'a', number>;
  cardBg: Record<'r' | 'g' | 'b' | 'a', number>;
  cardTitleColor: Record<'r' | 'g' | 'b' | 'a', number>;
  cardTextColor: Record<'r' | 'g' | 'b' | 'a', number>;
};

const defaultProps: FeatureGridProps = {
  heading: 'Feature set, distilled',
  subheading: 'Clear structure for benefits, proof, and next steps.',
  featureOneTitle: 'Composable blocks',
  featureOneCopy:
    'Drag, drop, and resize sections that snap to a tidy grid. No accidental misalignments.',
  featureTwoTitle: 'Editorial control',
  featureTwoCopy:
    'Inline copy updates keep writers in flow while designers lock layout rules.',
  featureThreeTitle: 'Instant variants',
  featureThreeCopy:
    'Duplicate sections and tweak copy to test messages without touching layout.',
  background: { r: 255, g: 255, b: 255, a: 1 },
  borderColor: { r: 229, g: 231, b: 235, a: 1 },
  padding: 32,
  radius: 16,
  shadow: 4,
  headingColor: { r: 17, g: 24, b: 39, a: 1 },
  subheadingColor: { r: 107, g: 114, b: 128, a: 1 },
  cardBg: { r: 249, g: 250, b: 251, a: 1 },
  cardTitleColor: { r: 17, g: 24, b: 39, a: 1 },
  cardTextColor: { r: 75, g: 85, b: 99, a: 1 },
};

export const FeatureGrid: UserComponent<Partial<FeatureGridProps>> = (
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
    featureOneTitle,
    featureOneCopy,
    featureTwoTitle,
    featureTwoCopy,
    featureThreeTitle,
    featureThreeCopy,
    background,
    borderColor,
    padding,
    radius,
    shadow,
    headingColor,
    subheadingColor,
    cardBg,
    cardTitleColor,
    cardTextColor,
  } = {
    ...defaultProps,
    ...props,
  };

  const rgba = (c?: Record<'r' | 'g' | 'b' | 'a', number>) =>
    c ? `rgba(${Object.values(c)})` : undefined;

  const features = [
    { title: featureOneTitle, copy: featureOneCopy },
    { title: featureTwoTitle, copy: featureTwoCopy },
    { title: featureThreeTitle, copy: featureThreeCopy },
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
            : `0 18px 40px rgba(0,0,0,${Math.min(0.25, shadow / 100)})`,
      }}
    >
      <div style={{ marginBottom: '20px' }}>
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
            color: rgba(subheadingColor) || '#6b7280',
            fontSize: '14px',
            margin: '0 0 6px',
          }}
        />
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
            color: rgba(headingColor) || '#111827',
            fontSize: '26px',
            lineHeight: 1.3,
            fontWeight: 700,
            margin: 0,
          }}
        />
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '18px',
        }}
      >
        {features.map((feature, idx) => (
          <div
            key={idx}
            style={{
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              padding: '16px',
              backgroundColor: rgba(cardBg) || '#f9fafb',
              minHeight: '150px',
            }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                background: '#e5e7eb',
                marginBottom: '12px',
              }}
            />
            <ContentEditable
              html={feature.title}
              disabled={!enabled}
              tagName="h4"
              onChange={(e) => {
                const next = e.target.value;
                setProp((prop: Record<string, any>) => {
                  if (idx === 0) prop.featureOneTitle = next;
                  if (idx === 1) prop.featureTwoTitle = next;
                  if (idx === 2) prop.featureThreeTitle = next;
                }, 300);
              }}
              style={{
                color: rgba(cardTitleColor) || '#111827',
                fontSize: '17px',
                fontWeight: 600,
                margin: '0 0 8px',
              }}
            />
            <ContentEditable
              html={feature.copy}
              disabled={!enabled}
              tagName="p"
              onChange={(e) => {
                const next = e.target.value;
                setProp((prop: Record<string, any>) => {
                  if (idx === 0) prop.featureOneCopy = next;
                  if (idx === 1) prop.featureTwoCopy = next;
                  if (idx === 2) prop.featureThreeCopy = next;
                }, 300);
              }}
              style={{
                color: rgba(cardTextColor) || '#4b5563',
                fontSize: '14px',
                lineHeight: 1.6,
                margin: 0,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

FeatureGrid.craft = {
  displayName: 'Feature Grid',
  props: defaultProps,
  related: {
    toolbar: FeatureGridSettings,
  },
};
