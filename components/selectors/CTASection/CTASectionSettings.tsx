import React from 'react';

import { ToolbarItem, ToolbarSection } from '../../editor';

export const CTASectionSettings = () => {
  return (
    <>
      <ToolbarSection title="Content" props={['title', 'copy', 'buttonText']}>
        <ToolbarItem full propKey="title" type="text" label="Title" />
        <ToolbarItem full propKey="copy" type="text" label="Copy" />
        <ToolbarItem full propKey="buttonText" type="text" label="Button" />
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
        title="Background image"
        props={[
          'backgroundImageUrl',
          'backgroundImageSize',
          'backgroundImagePosition',
          'backgroundImageRepeat',
        ]}
      >
        <ToolbarItem
          full
          propKey="backgroundImageUrl"
          type="text"
          label="Image URL"
        />
        <ToolbarItem propKey="backgroundImageSize" type="select" label="Size">
          <option value="cover">cover</option>
          <option value="contain">contain</option>
          <option value="auto">auto</option>
        </ToolbarItem>
        <ToolbarItem
          propKey="backgroundImagePosition"
          type="select"
          label="Position"
        >
          <option value="center">center</option>
          <option value="top">top</option>
          <option value="right">right</option>
          <option value="bottom">bottom</option>
          <option value="left">left</option>
        </ToolbarItem>
        <ToolbarItem
          propKey="backgroundImageRepeat"
          type="select"
          label="Repeat"
        >
          <option value="no-repeat">no-repeat</option>
          <option value="repeat">repeat</option>
          <option value="repeat-x">repeat-x</option>
          <option value="repeat-y">repeat-y</option>
        </ToolbarItem>
      </ToolbarSection>

      <ToolbarSection
        title="Text"
        props={['titleColor', 'copyColor', 'buttonBg', 'buttonTextColor']}
      >
        <ToolbarItem full propKey="titleColor" type="color" label="Title" />
        <ToolbarItem full propKey="copyColor" type="color" label="Copy" />
        <ToolbarItem full propKey="buttonBg" type="bg" label="Button bg" />
        <ToolbarItem
          full
          propKey="buttonTextColor"
          type="color"
          label="Button text"
        />
      </ToolbarSection>
    </>
  );
};
