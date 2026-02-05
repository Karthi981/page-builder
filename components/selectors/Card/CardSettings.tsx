import React from 'react';

import { ToolbarSection, ToolbarItem } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

export const CardSettings = () => {
  return (
    <React.Fragment>
      {/* Image Settings */}
      <ToolbarSection title="Image">
        <ToolbarItem full propKey="imageUrl" type="text" label="Image URL" />
        <ToolbarItem
          full
          propKey="imageHeight"
          type="slider"
          label="Image Height"
          sliderOptions={{ min: 100, max: 500 }}
        />
        <ToolbarItem propKey="imageObjectFit" type="radio" label="Object Fit">
          <ToolbarRadio value="cover" label="Cover" />
          <ToolbarRadio value="contain" label="Contain" />
          <ToolbarRadio value="fill" label="Fill" />
        </ToolbarItem>
      </ToolbarSection>

      {/* Title Settings */}
      <ToolbarSection title="Title">
        <ToolbarItem full propKey="title" type="text" label="Title Text" />
        <ToolbarItem
          full
          propKey="titleFontSize"
          type="slider"
          label="Font Size"
          sliderOptions={{ min: 12, max: 48 }}
        />
        <ToolbarItem full propKey="titleColor" type="color" label="Color" />
        <ToolbarItem propKey="titleFontWeight" type="radio" label="Weight">
          <ToolbarRadio value="400" label="Normal" />
          <ToolbarRadio value="500" label="Medium" />
          <ToolbarRadio value="600" label="Semibold" />
          <ToolbarRadio value="700" label="Bold" />
        </ToolbarItem>
      </ToolbarSection>

      {/* Description Settings */}
      <ToolbarSection title="Description">
        <ToolbarItem
          full
          propKey="description"
          type="text"
          label="Description"
        />
        <ToolbarItem
          full
          propKey="descriptionFontSize"
          type="slider"
          label="Font Size"
          sliderOptions={{ min: 10, max: 24 }}
        />
        <ToolbarItem
          full
          propKey="descriptionColor"
          type="color"
          label="Color"
        />
      </ToolbarSection>

      {/* Button Settings */}
      <ToolbarSection title="Button">
        <ToolbarItem propKey="showButton" type="radio" label="Show Button">
          <ToolbarRadio value="true" label="Show" />
          <ToolbarRadio value="false" label="Hide" />
        </ToolbarItem>
        <ToolbarItem
          full
          propKey="buttonText"
          type="text"
          label="Button Text"
        />
        <ToolbarItem
          full
          propKey="buttonBackground"
          type="color"
          label="Background"
        />
        <ToolbarItem
          full
          propKey="buttonTextColor"
          type="color"
          label="Text Color"
        />
        <ToolbarItem
          full
          propKey="buttonRadius"
          type="slider"
          label="Radius"
          sliderOptions={{ min: 0, max: 24 }}
        />
      </ToolbarSection>

      {/* Card Styles */}
      <ToolbarSection title="Card Styles">
        <ToolbarItem full propKey="background" type="bg" label="Background" />
        <ToolbarItem
          full
          propKey="borderRadius"
          type="slider"
          label="Border Radius"
          sliderOptions={{ min: 0, max: 32 }}
        />
        <ToolbarItem
          full
          propKey="borderWidth"
          type="slider"
          label="Border Width"
          sliderOptions={{ min: 0, max: 5 }}
        />
        <ToolbarItem
          full
          propKey="borderColor"
          type="color"
          label="Border Color"
        />
        <ToolbarItem propKey="shadow" type="radio" label="Shadow">
          <ToolbarRadio value="none" label="None" />
          <ToolbarRadio value="sm" label="Small" />
          <ToolbarRadio value="md" label="Medium" />
          <ToolbarRadio value="lg" label="Large" />
          <ToolbarRadio value="xl" label="XL" />
        </ToolbarItem>
      </ToolbarSection>

      {/* Spacing */}
      <ToolbarSection
        title="Padding"
        props={['padding']}
        summary={({ padding }: Record<string, unknown>) => {
          const paddingValue = padding as number[] | undefined;
          return `${paddingValue?.[0] || 0}px ${paddingValue?.[1] || 0}px ${paddingValue?.[2] || 0}px ${paddingValue?.[3] || 0}px`;
        }}
      >
        <ToolbarItem propKey="padding" index={0} type="slider" label="Top" />
        <ToolbarItem propKey="padding" index={1} type="slider" label="Right" />
        <ToolbarItem propKey="padding" index={2} type="slider" label="Bottom" />
        <ToolbarItem propKey="padding" index={3} type="slider" label="Left" />
      </ToolbarSection>

      <ToolbarSection
        title="Margin"
        props={['margin']}
        summary={({ margin }: Record<string, unknown>) => {
          const marginValue = margin as number[] | undefined;
          return `${marginValue?.[0] || 0}px ${marginValue?.[1] || 0}px ${marginValue?.[2] || 0}px ${marginValue?.[3] || 0}px`;
        }}
      >
        <ToolbarItem propKey="margin" index={0} type="slider" label="Top" />
        <ToolbarItem propKey="margin" index={1} type="slider" label="Right" />
        <ToolbarItem propKey="margin" index={2} type="slider" label="Bottom" />
        <ToolbarItem propKey="margin" index={3} type="slider" label="Left" />
      </ToolbarSection>

      {/* Hover Effects */}
      <ToolbarSection title="Hover Effects">
        <ToolbarItem
          full
          propKey="hoverBackground"
          type="bg"
          label="Hover Background"
        />
        <ToolbarItem
          full
          propKey="hoverBorderColor"
          type="color"
          label="Hover Border"
        />
        <ToolbarItem propKey="hoverShadow" type="radio" label="Hover Shadow">
          <ToolbarRadio value="none" label="None" />
          <ToolbarRadio value="sm" label="Small" />
          <ToolbarRadio value="md" label="Medium" />
          <ToolbarRadio value="lg" label="Large" />
          <ToolbarRadio value="xl" label="XL" />
        </ToolbarItem>
        <ToolbarItem
          full
          propKey="hoverScale"
          type="slider"
          label="Hover Scale"
          sliderOptions={{ min: 1, max: 1.2, step: 0.01 }}
        />
      </ToolbarSection>

      {/* Transitions */}
      <ToolbarSection title="Transitions">
        <ToolbarItem
          full
          propKey="transitionDuration"
          type="slider"
          label="Duration (ms)"
          sliderOptions={{ min: 0, max: 1000, step: 50 }}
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
