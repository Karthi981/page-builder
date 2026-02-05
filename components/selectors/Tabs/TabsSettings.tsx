'use client';

import React from 'react';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';
import { ItemListControl } from '../../editor/PropertyControls';

export function TabsSettings() {
  return (
    <div>
      {/* Tabs Items */}
      <ToolbarSection title="Tabs" props={['items']}>
        <ItemListControl
          propKey="items"
          labelKey="label"
          minItems={1}
          maxItems={10}
          createNewItem={() => ({
            id: `tab-${Date.now()}`,
            label: 'New Tab',
            content: 'New tab content.',
          })}
        />
      </ToolbarSection>

      {/* Tab Button Styling */}
      <ToolbarSection
        title="Tab Button Style"
        props={[
          'tabBackground',
          'tabTextColor',
          'activeTabBackground',
          'activeTabTextColor',
        ]}
      >
        <ToolbarItem
          full
          label="Background"
          propKey="tabBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Text Color"
          propKey="tabTextColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Active Background"
          propKey="activeTabBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Active Text Color"
          propKey="activeTabTextColor"
          type="color"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Tab Typography"
        props={['tabFontSize', 'tabFontWeight', 'tabPadding']}
      >
        <ToolbarItem
          full
          label="Font Size"
          propKey="tabFontSize"
          type="slider"
          sliderOptions={{ min: 10, max: 24, step: 1 }}
        />
        <ToolbarItem
          full
          label="Font Weight"
          propKey="tabFontWeight"
          type="slider"
          sliderOptions={{ min: 300, max: 700, step: 100 }}
        />
        <ToolbarItem full label="Padding" propKey="tabPadding" type="text" />
      </ToolbarSection>

      <ToolbarSection
        title="Tab Appearance"
        props={['tabBorderColor', 'tabBorderRadius', 'gap']}
      >
        <ToolbarItem
          full
          label="Border Color"
          propKey="tabBorderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Border Radius"
          propKey="tabBorderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 20, step: 1 }}
        />
        <ToolbarItem
          full
          label="Tab Gap"
          propKey="gap"
          type="slider"
          sliderOptions={{ min: 0, max: 16, step: 1 }}
        />
      </ToolbarSection>

      {/* Content Styling */}
      <ToolbarSection
        title="Content Area"
        props={['contentBackground', 'contentBorderColor']}
      >
        <ToolbarItem
          full
          label="Background"
          propKey="contentBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Border Color"
          propKey="contentBorderColor"
          type="color"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Content Typography"
        props={['contentTextColor', 'contentFontSize', 'contentPadding']}
      >
        <ToolbarItem
          full
          label="Text Color"
          propKey="contentTextColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Font Size"
          propKey="contentFontSize"
          type="slider"
          sliderOptions={{ min: 12, max: 24, step: 1 }}
        />
        <ToolbarItem
          full
          label="Padding"
          propKey="contentPadding"
          type="text"
        />
      </ToolbarSection>

      {/* Hover States */}
      <ToolbarSection
        title="Hover Effects"
        props={['hoverTabBackground', 'transitionDuration']}
      >
        <ToolbarItem
          full
          label="Tab Hover Background"
          propKey="hoverTabBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Transition Duration (ms)"
          propKey="transitionDuration"
          type="slider"
          sliderOptions={{ min: 100, max: 500, step: 50 }}
        />
      </ToolbarSection>

      {/* Container Spacing */}
      <ToolbarSection title="Spacing" props={['margin']}>
        <ToolbarItem full label="Margin" propKey="margin" type="text" />
      </ToolbarSection>
    </div>
  );
}
