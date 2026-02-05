'use client';

import React from 'react';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';

export function HeadingSettings() {

  return (
    <div>
      <ToolbarSection title="Typography" props={['level', 'fontSize', 'fontWeight', 'textAlign']}>
        <ToolbarItem
          full
          label="Heading Level"
          propKey="level"
          type="text"
        />
        <ToolbarItem
          full
          label="Font Size (px)"
          propKey="fontSize"
          type="number"
        />
        <ToolbarItem
          full
          label="Font Weight"
          propKey="fontWeight"
          type="text"
        />
        <ToolbarItem
          full
          label="Text Align"
          propKey="textAlign"
          type="text"
        />
      </ToolbarSection>

      <ToolbarSection title="Colors" props={['color', 'background']}>
        <ToolbarItem
          full
          label="Text Color"
          propKey="color"
          type="color"
        />
        <ToolbarItem
          full
          label="Background"
          propKey="background"
          type="color"
        />
      </ToolbarSection>

      <ToolbarSection title="Spacing" props={['padding', 'margin']}>
        <ToolbarItem
          full
          label="Padding"
          propKey="padding"
          type="text"
        />
        <ToolbarItem
          full
          label="Margin"
          propKey="margin"
          type="text"
        />
      </ToolbarSection>

      <ToolbarSection title="Effects" props={['lineHeight', 'letterSpacing']}>
        <ToolbarItem
          full
          label="Line Height"
          propKey="lineHeight"
          type="number"
        />
        <ToolbarItem
          full
          label="Letter Spacing (px)"
          propKey="letterSpacing"
          type="number"
        />
      </ToolbarSection>
    </div>
  );
}
