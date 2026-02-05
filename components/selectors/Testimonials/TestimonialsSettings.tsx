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

export function TestimonialsSettings() {
  return (
    <div>
      <ToolbarSection title="Content" props={['title']}>
        <ToolbarItem full label="Section Title" propKey="title" type="text" />
      </ToolbarSection>

      <ToolbarSection title="Testimonials" props={['items']}>
        <ItemListControl
          propKey="items"
          labelKey="author"
          minItems={1}
          maxItems={12}
          addLabel="Add Testimonial"
          itemLabel="Testimonial"
          createNewItem={() => ({
            quote: 'Enter testimonial quote here...',
            author: 'Author Name',
            role: 'Position, Company',
            avatarUrl: '',
          })}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Container"
        props={['backgroundColor', 'backgroundImageUrl']}
      >
        <BackgroundControl
          colorPropKey="backgroundColor"
          imagePropKey="backgroundImageUrl"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Card Styling"
        props={['cardBackground', 'cardBorderColor', 'cardBorderRadius']}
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
          sliderOptions={{ min: 12, max: 48, step: 2 }}
        />
        <ShadowControl propKey="cardShadow" />
        <ToolbarItem
          full
          label="Card Gap"
          propKey="gap"
          type="slider"
          sliderOptions={{ min: 12, max: 48, step: 2 }}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Avatar"
        props={['avatarSize', 'avatarBorderRadius']}
      >
        <ToolbarItem
          full
          label="Avatar Size"
          propKey="avatarSize"
          type="slider"
          sliderOptions={{ min: 32, max: 80, step: 4 }}
        />
        <ToolbarItem
          full
          label="Avatar Roundness"
          propKey="avatarBorderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 50, step: 5 }}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Typography"
        props={['titleFontSize', 'quoteFontSize', 'authorFontSize']}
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
          label="Quote Color"
          propKey="quoteColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Quote Size"
          propKey="quoteFontSize"
          type="slider"
          sliderOptions={{ min: 12, max: 24, step: 1 }}
        />
        <ToolbarItem
          full
          label="Quote Icon Color"
          propKey="quoteIconColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Author Color"
          propKey="authorColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Author Size"
          propKey="authorFontSize"
          type="slider"
          sliderOptions={{ min: 12, max: 20, step: 1 }}
        />
        <ToolbarItem full label="Role Color" propKey="roleColor" type="color" />
        <ToolbarItem
          full
          label="Role Size"
          propKey="roleFontSize"
          type="slider"
          sliderOptions={{ min: 10, max: 16, step: 1 }}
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
