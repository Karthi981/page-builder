import React from 'react';

import { ToolbarItem, ToolbarSection } from '../../editor';

export const FeatureGridSettings = () => {
  return (
    <>
      <ToolbarSection
        title="Intro"
        props={['heading', 'subheading']}
        summary={({ heading }: Record<string, unknown>) => `${heading || ''}`}
      >
        <ToolbarItem full propKey="heading" type="text" label="Heading" />
        <ToolbarItem full propKey="subheading" type="text" label="Subheading" />
      </ToolbarSection>

      <ToolbarSection
        title="Style"
        props={['background', 'borderColor', 'padding', 'radius', 'shadow']}
      >
        <ToolbarItem full propKey="background" type="bg" label="Background" />
        <ToolbarItem full propKey="borderColor" type="color" label="Border" />
        <ToolbarItem full propKey="padding" type="slider" label="Padding" />
        <ToolbarItem full propKey="radius" type="slider" label="Radius" />
        <ToolbarItem full propKey="shadow" type="slider" label="Shadow" />
      </ToolbarSection>

      <ToolbarSection
        title="Colors"
        props={[
          'headingColor',
          'subheadingColor',
          'cardBg',
          'cardTitleColor',
          'cardTextColor',
        ]}
      >
        <ToolbarItem full propKey="headingColor" type="color" label="Heading" />
        <ToolbarItem
          full
          propKey="subheadingColor"
          type="color"
          label="Subheading"
        />
        <ToolbarItem full propKey="cardBg" type="bg" label="Card bg" />
        <ToolbarItem
          full
          propKey="cardTitleColor"
          type="color"
          label="Card title"
        />
        <ToolbarItem
          full
          propKey="cardTextColor"
          type="color"
          label="Card text"
        />
      </ToolbarSection>
      <ToolbarSection
        title="Features"
        props={['featureOneTitle', 'featureTwoTitle']}
      >
        <ToolbarItem
          full
          propKey="featureOneTitle"
          type="text"
          label="Feature 1 Title"
        />
        <ToolbarItem
          full
          propKey="featureOneCopy"
          type="text"
          label="Feature 1 Copy"
        />
        <ToolbarItem
          full
          propKey="featureTwoTitle"
          type="text"
          label="Feature 2 Title"
        />
        <ToolbarItem
          full
          propKey="featureTwoCopy"
          type="text"
          label="Feature 2 Copy"
        />
        <ToolbarItem
          full
          propKey="featureThreeTitle"
          type="text"
          label="Feature 3 Title"
        />
        <ToolbarItem
          full
          propKey="featureThreeCopy"
          type="text"
          label="Feature 3 Copy"
        />
      </ToolbarSection>
    </>
  );
};
