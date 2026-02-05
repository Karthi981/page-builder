'use client';

import React from 'react';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';

export function TableSettings() {

  return (
    <div>
      <ToolbarSection title="Table Settings" props={['rows', 'cols']}>
        <ToolbarItem
          full
          label="Rows"
          propKey="rows"
          type="number"
        />
        <ToolbarItem
          full
          label="Columns"
          propKey="cols"
          type="number"
        />
      </ToolbarSection>

      <ToolbarSection title="Styling" props={['borderColor', 'headerBackground', 'cellPadding']}>
        <ToolbarItem
          full
          label="Border Color"
          propKey="borderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Header Background"
          propKey="headerBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Cell Padding (px)"
          propKey="cellPadding"
          type="number"
        />
      </ToolbarSection>

      <ToolbarSection title="Spacing" props={['margin']}>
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
