import React from 'react';

import { ToolbarSection, ToolbarItem } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

export const IframeSettings = () => {
  return (
    <React.Fragment>
      {/* Source */}
      <ToolbarSection title="Iframe Source">
        <ToolbarItem full propKey="src" type="text" label="URL" />
        <ToolbarItem
          full
          propKey="title"
          type="text"
          label="Title (for accessibility)"
        />
      </ToolbarSection>

      {/* Sizing */}
      <ToolbarSection title="Size">
        <ToolbarItem full propKey="width" type="text" label="Width" />
        <ToolbarItem
          full
          propKey="height"
          type="slider"
          label="Height"
          sliderOptions={{ min: 100, max: 800, step: 10 }}
        />
      </ToolbarSection>

      {/* Iframe Options */}
      <ToolbarSection title="Options">
        <ToolbarItem
          propKey="allowFullscreen"
          type="radio"
          label="Allow Fullscreen"
        >
          <ToolbarRadio value="true" label="Yes" />
          <ToolbarRadio value="false" label="No" />
        </ToolbarItem>
        <ToolbarItem propKey="loading" type="radio" label="Loading">
          <ToolbarRadio value="eager" label="Eager" />
          <ToolbarRadio value="lazy" label="Lazy" />
        </ToolbarItem>
        <ToolbarItem
          full
          propKey="sandbox"
          type="text"
          label="Sandbox (leave empty for none)"
        />
      </ToolbarSection>

      {/* Container Styles */}
      <ToolbarSection title="Container Styles">
        <ToolbarItem full propKey="background" type="bg" label="Background" />
        <ToolbarItem
          full
          propKey="borderRadius"
          type="slider"
          label="Border Radius"
          sliderOptions={{ min: 0, max: 24 }}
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
    </React.Fragment>
  );
};
