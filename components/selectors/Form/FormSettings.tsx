'use client';

import React from 'react';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';

export function FormSettings() {

  return (
    <div>
      <ToolbarSection title="Form Layout" props={['layout', 'gap']}>
        <ToolbarItem
          full
          label="Layout"
          propKey="layout"
          type="text"
        />
        <ToolbarItem
          full
          label="Field Gap (px)"
          propKey="gap"
          type="number"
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

      <ToolbarSection title="Border & Background" props={['borderColor', 'background', 'borderRadius']}>
        <ToolbarItem
          full
          label="Border Color"
          propKey="borderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Background"
          propKey="background"
          type="color"
        />
        <ToolbarItem
          full
          label="Border Radius (px)"
          propKey="borderRadius"
          type="number"
        />
      </ToolbarSection>
    </div>
  );
}
