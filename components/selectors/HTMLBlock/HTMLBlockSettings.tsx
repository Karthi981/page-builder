import React from 'react';

import { ToolbarSection, ToolbarItem } from '../../editor';

export const HTMLBlockSettings = () => {
  return (
    <React.Fragment>
      {/* Code Editor */}
      <ToolbarSection title="HTML Content">
        <ToolbarItem full propKey="htmlContent" type="text" label="HTML Code" />
      </ToolbarSection>

      <ToolbarSection title="CSS Styles">
        <ToolbarItem full propKey="cssContent" type="text" label="CSS Code" />
      </ToolbarSection>

      {/* Sizing */}
      <ToolbarSection title="Sizing">
        <ToolbarItem full propKey="width" type="text" label="Width" />
        <ToolbarItem
          full
          propKey="minHeight"
          type="slider"
          label="Min Height"
          sliderOptions={{ min: 50, max: 500 }}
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
