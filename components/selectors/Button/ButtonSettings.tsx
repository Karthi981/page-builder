import React from 'react';

import { ToolbarSection, ToolbarItem } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

export const ButtonSettings = () => {
  return (
    <React.Fragment>
      <ToolbarSection
        title="Colors"
        props={['background', 'color']}
        summary={({ background, color }: Record<string, unknown>) => {
          const bgValue = background as Record<string, number> | undefined;
          const colorValue = color as Record<string, number> | undefined;
          return (
            <div className="flex flex-row-reverse">
              <div
                style={{
                  background:
                    (bgValue && `rgba(${Object.values(bgValue)})`) ||
                    'transparent',
                }}
                className="shadow-md flex-end w-6 h-6 text-center flex items-center rounded-full bg-black"
              >
                <p
                  style={{
                    color: colorValue && `rgba(${Object.values(colorValue)})`,
                  }}
                  className="text-white w-full text-center"
                >
                  T
                </p>
              </div>
            </div>
          );
        }}
      >
        <ToolbarItem
          full={true}
          propKey="background"
          type="bg"
          label="Background"
        />
        <ToolbarItem full={true} propKey="color" type="color" label="Text" />
      </ToolbarSection>
      <ToolbarSection
        title="Margin"
        props={['margin']}
        summary={({ margin }: Record<string, unknown>) => {
          const marginValue = margin as number[] | undefined;
          return `${marginValue?.[0] || 0}px ${marginValue?.[1] || 0}px ${marginValue?.[2] || 0}px ${
            marginValue?.[3] || 0
          }px`;
        }}
      >
        <ToolbarItem propKey="margin" index={0} type="slider" label="Top" />
        <ToolbarItem propKey="margin" index={1} type="slider" label="Right" />
        <ToolbarItem propKey="margin" index={2} type="slider" label="Bottom" />
        <ToolbarItem propKey="margin" index={3} type="slider" label="Left" />
      </ToolbarSection>
      <ToolbarSection title="Decoration">
        <ToolbarItem propKey="variant" type="radio" label="Variant">
          <ToolbarRadio value="solid" label="Solid" />
          <ToolbarRadio value="outline" label="Outline" />
          <ToolbarRadio value="ghost" label="Ghost" />
        </ToolbarItem>

        <ToolbarItem propKey="widthMode" type="radio" label="Width">
          <ToolbarRadio value="auto" label="Auto" />
          <ToolbarRadio value="full" label="Full" />
          <ToolbarRadio value="custom" label="Custom" />
        </ToolbarItem>

        <ToolbarItem
          full
          propKey="customWidth"
          type="text"
          label="Custom width"
        />

        <ToolbarItem full propKey="paddingX" type="slider" label="Padding X" />
        <ToolbarItem full propKey="paddingY" type="slider" label="Padding Y" />
        <ToolbarItem full propKey="radius" type="slider" label="Radius" />
        <ToolbarItem
          full
          propKey="borderWidth"
          type="slider"
          label="Border width"
        />
        <ToolbarItem
          full
          propKey="borderColor"
          type="color"
          label="Border color"
        />
      </ToolbarSection>
    </React.Fragment>
  );
};
