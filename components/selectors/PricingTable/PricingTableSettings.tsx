import React from 'react';

import { ToolbarItem, ToolbarSection } from '../../editor';

export const PricingTableSettings = () => {
  return (
    <>
      <ToolbarSection title="Intro" props={['heading', 'subheading']}>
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
          'highlightCardBg',
          'cardHeadingColor',
          'cardTextColor',
          'buttonBg',
          'buttonTextColor',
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
          propKey="highlightCardBg"
          type="bg"
          label="Highlight bg"
        />
        <ToolbarItem
          full
          propKey="cardHeadingColor"
          type="color"
          label="Card heading"
        />
        <ToolbarItem
          full
          propKey="cardTextColor"
          type="color"
          label="Card text"
        />
        <ToolbarItem full propKey="buttonBg" type="bg" label="Button bg" />
        <ToolbarItem
          full
          propKey="buttonTextColor"
          type="color"
          label="Button text"
        />
      </ToolbarSection>
      <ToolbarSection title="Plan A" props={['primaryName', 'primaryPrice']}>
        <ToolbarItem full propKey="primaryName" type="text" label="Name" />
        <ToolbarItem full propKey="primaryPrice" type="text" label="Price" />
        <ToolbarItem
          full
          propKey="primaryDesc"
          type="text"
          label="Description"
        />
        <ToolbarItem full propKey="primaryCta" type="text" label="CTA" />
      </ToolbarSection>
      <ToolbarSection
        title="Plan B"
        props={['secondaryName', 'secondaryPrice']}
      >
        <ToolbarItem full propKey="secondaryName" type="text" label="Name" />
        <ToolbarItem full propKey="secondaryPrice" type="text" label="Price" />
        <ToolbarItem
          full
          propKey="secondaryDesc"
          type="text"
          label="Description"
        />
        <ToolbarItem full propKey="secondaryCta" type="text" label="CTA" />
      </ToolbarSection>
    </>
  );
};
