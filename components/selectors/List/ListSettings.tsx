'use client';

import React from 'react';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';

export function ListSettings() {

  return (
    <div>
      <ToolbarSection title="List Type" props={['listType']}>
        <ToolbarItem
          full
          label="List Type"
          propKey="listType"
          type="text"
        />
      </ToolbarSection>

      <ToolbarSection title="Styling" props={['fontSize', 'color', 'gap']}>
        <ToolbarItem
          full
          label="Font Size (px)"
          propKey="fontSize"
          type="number"
        />
        <ToolbarItem
          full
          label="Text Color"
          propKey="color"
          type="color"
        />
        <ToolbarItem
          full
          label="Item Gap (px)"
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
    </div>
  );
}
