import React from 'react';

import { ToolbarItem, ToolbarSection } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

export const RichTextSettings = () => {
  return (
    <>
      <ToolbarSection
        title="Typography"
        props={['fontSize', 'lineHeight', 'textAlign']}
      >
        <ToolbarItem full propKey="fontSize" type="slider" label="Font size" />
        <ToolbarItem
          full
          propKey="lineHeight"
          type="slider"
          label="Line height"
        />
        <ToolbarItem propKey="textAlign" type="radio" label="Align">
          <ToolbarRadio value="left" label="Left" />
          <ToolbarRadio value="center" label="Center" />
          <ToolbarRadio value="right" label="Right" />
        </ToolbarItem>
      </ToolbarSection>

      <ToolbarSection title="Color" props={['color']}>
        <ToolbarItem full propKey="color" type="color" label="Text color" />
      </ToolbarSection>

      <ToolbarSection title="Content" props={['content']}>
        <ToolbarItem full propKey="content" type="text" label="HTML" />
      </ToolbarSection>
    </>
  );
};
