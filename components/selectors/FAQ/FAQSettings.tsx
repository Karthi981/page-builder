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

export function FAQSettings() {
  return (
    <div>
      <ToolbarSection title="Content" props={['title']}>
        <ToolbarItem full label="Section Title" propKey="title" type="text" />
      </ToolbarSection>

      <ToolbarSection title="FAQ Items" props={['items']}>
        <ItemListControl
          propKey="items"
          labelKey="question"
          minItems={1}
          maxItems={20}
          addLabel="Add FAQ Item"
          itemLabel="FAQ"
          createNewItem={() => ({
            question: 'New Question',
            answer: 'Enter your answer here.',
          })}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Container"
        props={['backgroundColor', 'borderRadius']}
      >
        <BackgroundControl colorPropKey="backgroundColor" />
        <ToolbarItem
          full
          label="Border Radius"
          propKey="borderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 24, step: 1 }}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Item Styling"
        props={['itemBackground', 'itemBorderColor', 'itemBorderRadius', 'gap']}
      >
        <ToolbarItem
          full
          label="Item Background"
          propKey="itemBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Item Border Color"
          propKey="itemBorderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Item Border Radius"
          propKey="itemBorderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 20, step: 1 }}
        />
        <ToolbarItem
          full
          label="Item Gap"
          propKey="gap"
          type="slider"
          sliderOptions={{ min: 0, max: 32, step: 2 }}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Typography"
        props={['titleFontSize', 'questionFontSize', 'answerFontSize']}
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
          label="Question Color"
          propKey="questionColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Question Size"
          propKey="questionFontSize"
          type="slider"
          sliderOptions={{ min: 12, max: 24, step: 1 }}
        />
        <ToolbarItem
          full
          label="Answer Color"
          propKey="answerColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Answer Size"
          propKey="answerFontSize"
          type="slider"
          sliderOptions={{ min: 12, max: 20, step: 1 }}
        />
        <ToolbarItem full label="Icon Color" propKey="iconColor" type="color" />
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
        </HoverStateControl>
      </ToolbarSection>

      <ToolbarSection title="Spacing" props={['padding', 'margin']}>
        <ToolbarItem full label="Padding" propKey="padding" type="text" />
        <ToolbarItem full label="Margin" propKey="margin" type="text" />
      </ToolbarSection>
    </div>
  );
}
