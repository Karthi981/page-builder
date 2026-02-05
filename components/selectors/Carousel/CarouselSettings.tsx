import React from 'react';

import { ToolbarSection, ToolbarItem } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

export const CarouselSettings = () => {
  return (
    <React.Fragment>
      {/* Type Selection */}
      <ToolbarSection title="Carousel Type">
        <ToolbarItem propKey="type" type="radio" label="Type">
          <ToolbarRadio value="image" label="Image Carousel" />
          <ToolbarRadio value="card" label="Card Carousel" />
        </ToolbarItem>
      </ToolbarSection>

      {/* Slides Management */}
      <ToolbarSection title="Slides">
        <ToolbarItem
          full
          propKey="slidesToShow"
          type="slider"
          label="Slides to Show"
          sliderOptions={{ min: 1, max: 4, step: 1 }}
        />
        <ToolbarItem
          full
          propKey="slideHeight"
          type="slider"
          label="Slide Height"
          sliderOptions={{ min: 150, max: 600, step: 10 }}
        />
        <ToolbarItem
          full
          propKey="gap"
          type="slider"
          label="Gap between Slides"
          sliderOptions={{ min: 0, max: 50 }}
        />
      </ToolbarSection>

      {/* Autoplay Settings */}
      <ToolbarSection title="Autoplay">
        <ToolbarItem propKey="autoplay" type="radio" label="Autoplay">
          <ToolbarRadio value="true" label="Enabled" />
          <ToolbarRadio value="false" label="Disabled" />
        </ToolbarItem>
        <ToolbarItem
          full
          propKey="autoplaySpeed"
          type="slider"
          label="Speed (ms)"
          sliderOptions={{ min: 1000, max: 10000, step: 500 }}
        />
        <ToolbarItem propKey="pauseOnHover" type="radio" label="Pause on Hover">
          <ToolbarRadio value="true" label="Yes" />
          <ToolbarRadio value="false" label="No" />
        </ToolbarItem>
      </ToolbarSection>

      {/* Navigation */}
      <ToolbarSection title="Navigation">
        <ToolbarItem propKey="showArrows" type="radio" label="Show Arrows">
          <ToolbarRadio value="true" label="Show" />
          <ToolbarRadio value="false" label="Hide" />
        </ToolbarItem>
        <ToolbarItem propKey="showDots" type="radio" label="Show Dots">
          <ToolbarRadio value="true" label="Show" />
          <ToolbarRadio value="false" label="Hide" />
        </ToolbarItem>
        <ToolbarItem propKey="infiniteLoop" type="radio" label="Infinite Loop">
          <ToolbarRadio value="true" label="Yes" />
          <ToolbarRadio value="false" label="No" />
        </ToolbarItem>
      </ToolbarSection>

      {/* Arrow Styling */}
      <ToolbarSection title="Arrow Styles">
        <ToolbarItem
          full
          propKey="arrowBackground"
          type="bg"
          label="Background"
        />
        <ToolbarItem
          full
          propKey="arrowColor"
          type="color"
          label="Icon Color"
        />
        <ToolbarItem
          full
          propKey="arrowSize"
          type="slider"
          label="Size"
          sliderOptions={{ min: 30, max: 60 }}
        />
      </ToolbarSection>

      {/* Dot Styling */}
      <ToolbarSection title="Dot Styles">
        <ToolbarItem full propKey="dotColor" type="color" label="Dot Color" />
        <ToolbarItem
          full
          propKey="dotActiveColor"
          type="color"
          label="Active Color"
        />
        <ToolbarItem
          full
          propKey="dotSize"
          type="slider"
          label="Dot Size"
          sliderOptions={{ min: 6, max: 16 }}
        />
      </ToolbarSection>

      {/* Card Styling (only for card type) */}
      <ToolbarSection title="Card Styles (Card Type Only)">
        <ToolbarItem
          full
          propKey="cardBackground"
          type="bg"
          label="Background"
        />
        <ToolbarItem
          full
          propKey="cardBorderRadius"
          type="slider"
          label="Border Radius"
          sliderOptions={{ min: 0, max: 24 }}
        />
        <ToolbarItem
          full
          propKey="cardPadding"
          type="slider"
          label="Padding"
          sliderOptions={{ min: 0, max: 32 }}
        />
        <ToolbarItem propKey="cardShadow" type="radio" label="Shadow">
          <ToolbarRadio value="none" label="None" />
          <ToolbarRadio value="sm" label="Small" />
          <ToolbarRadio value="md" label="Medium" />
          <ToolbarRadio value="lg" label="Large" />
          <ToolbarRadio value="xl" label="XL" />
        </ToolbarItem>
      </ToolbarSection>

      {/* Transitions */}
      <ToolbarSection title="Transitions">
        <ToolbarItem
          full
          propKey="transitionDuration"
          type="slider"
          label="Duration (ms)"
          sliderOptions={{ min: 100, max: 1000, step: 50 }}
        />
        <ToolbarItem propKey="transitionEasing" type="radio" label="Easing">
          <ToolbarRadio value="ease" label="Ease" />
          <ToolbarRadio value="ease-in" label="Ease In" />
          <ToolbarRadio value="ease-out" label="Ease Out" />
          <ToolbarRadio value="ease-in-out" label="Ease In-Out" />
          <ToolbarRadio value="linear" label="Linear" />
        </ToolbarItem>
      </ToolbarSection>
    </React.Fragment>
  );
};
