'use client';

import React from 'react';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';
import { ItemListControl } from '../../editor/PropertyControls';

export function AccordionSettings() {
  return (
    <div>
      {/* Accordion Items */}
      <ToolbarSection title="Accordion Items" props={['items']}>
        <ItemListControl
          propKey="items"
          labelKey="title"
          minItems={1}
          maxItems={20}
          createNewItem={() => ({
            id: `acc-${Date.now()}`,
            title: 'New Accordion Item',
            content: 'Accordion content here.',
          })}
        />
      </ToolbarSection>

      {/* Behavior */}
      <ToolbarSection title="Behavior" props={['allowMultiple']}>
        <ToolbarItem
          full
          label="Allow Multiple Open"
          propKey="allowMultiple"
          type="radio"
          radioOptions={[
            { label: 'Single', value: false },
            { label: 'Multiple', value: true },
          ]}
        />
      </ToolbarSection>

      {/* Header Styling */}
      <ToolbarSection
        title="Header Style"
        props={['headerBackground', 'headerTextColor']}
      >
        <ToolbarItem
          full
          label="Background"
          propKey="headerBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Text Color"
          propKey="headerTextColor"
          type="color"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Header Typography"
        props={['headerFontSize', 'headerFontWeight', 'headerPadding']}
      >
        <ToolbarItem
          full
          label="Font Size"
          propKey="headerFontSize"
          type="slider"
          sliderOptions={{ min: 12, max: 24, step: 1 }}
        />
        <ToolbarItem
          full
          label="Font Weight"
          propKey="headerFontWeight"
          type="slider"
          sliderOptions={{ min: 300, max: 700, step: 100 }}
        />
        <ToolbarItem full label="Padding" propKey="headerPadding" type="text" />
      </ToolbarSection>

      {/* Content Styling */}
      <ToolbarSection
        title="Content Style"
        props={['contentBackground', 'contentTextColor']}
      >
        <ToolbarItem
          full
          label="Background"
          propKey="contentBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Text Color"
          propKey="contentTextColor"
          type="color"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Content Typography"
        props={['contentFontSize', 'contentPadding']}
      >
        <ToolbarItem
          full
          label="Font Size"
          propKey="contentFontSize"
          type="slider"
          sliderOptions={{ min: 12, max: 20, step: 1 }}
        />
        <ToolbarItem
          full
          label="Padding"
          propKey="contentPadding"
          type="text"
        />
      </ToolbarSection>

      {/* Container */}
      <ToolbarSection
        title="Container"
        props={['borderColor', 'borderWidth', 'borderRadius', 'gap']}
      >
        <ToolbarItem
          full
          label="Border Color"
          propKey="borderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Border Width"
          propKey="borderWidth"
          type="slider"
          sliderOptions={{ min: 0, max: 4, step: 1 }}
        />
        <ToolbarItem
          full
          label="Border Radius"
          propKey="borderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 20, step: 1 }}
        />
        <ToolbarItem
          full
          label="Item Gap"
          propKey="gap"
          type="slider"
          sliderOptions={{ min: 0, max: 24, step: 2 }}
        />
      </ToolbarSection>

      {/* Icon */}
      <ToolbarSection title="Icon" props={['iconColor', 'iconSize']}>
        <ToolbarItem full label="Icon Color" propKey="iconColor" type="color" />
        <ToolbarItem
          full
          label="Icon Size"
          propKey="iconSize"
          type="slider"
          sliderOptions={{ min: 14, max: 28, step: 2 }}
        />
      </ToolbarSection>

      {/* Hover Effects */}
      <ToolbarSection
        title="Hover Effects"
        props={['hoverHeaderBackground', 'transitionDuration']}
      >
        <ToolbarItem
          full
          label="Hover Background"
          propKey="hoverHeaderBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Transition (ms)"
          propKey="transitionDuration"
          type="slider"
          sliderOptions={{ min: 100, max: 500, step: 50 }}
        />
      </ToolbarSection>

      {/* Spacing */}
      <ToolbarSection title="Spacing" props={['margin']}>
        <ToolbarItem full label="Margin" propKey="margin" type="text" />
      </ToolbarSection>
    </div>
  );
}
