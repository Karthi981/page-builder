import React from 'react';

import { ToolbarItem, ToolbarSection } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

export const PageHeaderSettings = () => {
  return (
    <>
      <ToolbarSection title="Content" props={['eyebrow', 'title', 'subtitle']}>
        <ToolbarItem full propKey="eyebrow" type="text" label="Eyebrow" />
        <ToolbarItem full propKey="title" type="text" label="Title" />
        <ToolbarItem full propKey="subtitle" type="text" label="Subtitle" />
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
        title="Text"
        props={[
          'titleColor',
          'subtitleColor',
          'eyebrowColor',
          'titleFontSize',
          'subtitleFontSize',
        ]}
      >
        <ToolbarItem
          full
          propKey="titleColor"
          type="color"
          label="Title color"
        />
        <ToolbarItem
          full
          propKey="subtitleColor"
          type="color"
          label="Subtitle color"
        />
        <ToolbarItem
          full
          propKey="eyebrowColor"
          type="color"
          label="Eyebrow color"
        />
        <ToolbarItem
          full
          propKey="titleFontSize"
          type="slider"
          label="Title size"
        />
        <ToolbarItem
          full
          propKey="subtitleFontSize"
          type="slider"
          label="Subtitle size"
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
