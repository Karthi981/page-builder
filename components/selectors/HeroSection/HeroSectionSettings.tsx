import React from 'react';

import { ToolbarItem, ToolbarSection } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

export const HeroSectionSettings = () => {
  return (
    <>
      <ToolbarSection
        title="Content"
        props={['eyebrow', 'title', 'subtitle', 'primaryCta', 'secondaryCta']}
      >
        <ToolbarItem full propKey="eyebrow" type="text" label="Eyebrow" />
        <ToolbarItem full propKey="title" type="text" label="Title" />
        <ToolbarItem full propKey="subtitle" type="text" label="Subtitle" />
        <ToolbarItem
          full
          propKey="primaryCta"
          type="text"
          label="Primary CTA"
        />
        <ToolbarItem
          full
          propKey="secondaryCta"
          type="text"
          label="Secondary CTA"
        />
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
          'titleColor',
          'subtitleColor',
          'eyebrowTextColor',
          'eyebrowBg',
          'primaryButtonBg',
          'primaryButtonText',
          'secondaryButtonBg',
          'secondaryButtonText',
        ]}
      >
        <ToolbarItem full propKey="titleColor" type="color" label="Title" />
        <ToolbarItem
          full
          propKey="subtitleColor"
          type="color"
          label="Subtitle"
        />
        <ToolbarItem
          full
          propKey="eyebrowTextColor"
          type="color"
          label="Eyebrow text"
        />
        <ToolbarItem full propKey="eyebrowBg" type="bg" label="Eyebrow bg" />
        <ToolbarItem
          full
          propKey="primaryButtonBg"
          type="bg"
          label="Primary btn bg"
        />
        <ToolbarItem
          full
          propKey="primaryButtonText"
          type="color"
          label="Primary btn text"
        />
        <ToolbarItem
          full
          propKey="secondaryButtonBg"
          type="bg"
          label="Secondary btn bg"
        />
        <ToolbarItem
          full
          propKey="secondaryButtonText"
          type="color"
          label="Secondary btn text"
        />
      </ToolbarSection>
      <ToolbarSection title="Layout" props={['align']}>
        <ToolbarItem propKey="align" type="radio" label="Alignment">
          <ToolbarRadio value="left" label="Left" />
          <ToolbarRadio value="center" label="Center" />
        </ToolbarItem>
      </ToolbarSection>
    </>
  );
};
