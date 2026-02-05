'use client';

import React from 'react';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';
import {
  BackgroundControl,
  ShadowControl,
  HoverStateControl,
} from '../../editor/PropertyControls';
import { ItemListControl } from '../../editor/PropertyControls/ItemListControl';

export function StatsSettings() {
  return (
    <div>
      <ToolbarSection title="Content" props={['title']}>
        <ToolbarItem full label="Section Title" propKey="title" type="text" />
      </ToolbarSection>

      <ToolbarSection title="Stats Items" props={['items']}>
        <ItemListControl
          propKey="items"
          labelKey="label"
          minItems={1}
          maxItems={12}
          addLabel="Add Stat"
          itemLabel="Stat"
          createNewItem={() => ({
            number: '0+',
            label: 'New Stat',
          })}
        />
      </ToolbarSection>

      <ToolbarSection title="Container" props={['backgroundColor']}>
        <BackgroundControl colorPropKey="backgroundColor" />
      </ToolbarSection>

      <ToolbarSection
        title="Card Styling"
        props={[
          'cardBackground',
          'cardBorderColor',
          'cardBorderRadius',
          'cardPadding',
        ]}
      >
        <ToolbarItem
          full
          label="Card Background"
          propKey="cardBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Card Border Color"
          propKey="cardBorderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Card Border Radius"
          propKey="cardBorderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 24, step: 1 }}
        />
        <ToolbarItem
          full
          label="Card Padding"
          propKey="cardPadding"
          type="slider"
          sliderOptions={{ min: 8, max: 48, step: 2 }}
        />
        <ToolbarItem
          full
          label="Card Gap"
          propKey="gap"
          type="slider"
          sliderOptions={{ min: 8, max: 48, step: 2 }}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Typography"
        props={['titleFontSize', 'numberFontSize', 'labelFontSize']}
      >
        <ToolbarItem
          full
          label="Title Color"
          propKey="titleColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Title Size"
          propKey="titleFontSize"
          type="slider"
          sliderOptions={{ min: 18, max: 48, step: 1 }}
        />
        <ToolbarItem
          full
          label="Number Color"
          propKey="numberColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Number Size"
          propKey="numberFontSize"
          type="slider"
          sliderOptions={{ min: 24, max: 72, step: 1 }}
        />
        <ToolbarItem
          full
          label="Label Color"
          propKey="labelColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Label Size"
          propKey="labelFontSize"
          type="slider"
          sliderOptions={{ min: 10, max: 20, step: 1 }}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Hover States"
        props={['hoverMode', 'hoverBackground', 'hoverBorderColor']}
      >
        <HoverStateControl showModeToggle={true}>
          <ToolbarItem
            full
            label="Hover Background"
            propKey="hoverBackground"
            type="color"
          />
          <ToolbarItem
            full
            label="Hover Border"
            propKey="hoverBorderColor"
            type="color"
          />
          <ShadowControl propKey="hoverShadow" />
          <ToolbarItem
            full
            label="Hover Scale"
            propKey="hoverScale"
            type="slider"
            sliderOptions={{ min: 1, max: 1.1, step: 0.01 }}
          />
        </HoverStateControl>
      </ToolbarSection>

      <ToolbarSection title="Spacing" props={['padding', 'margin']}>
        <ToolbarItem full label="Padding" propKey="padding" type="text" />
        <ToolbarItem full label="Margin" propKey="margin" type="text" />
      </ToolbarSection>
    </div>
  );
}
