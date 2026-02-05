import React from 'react';

import { ToolbarSection, ToolbarItem } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

export const ContainerSettings = () => {
  return (
    <React.Fragment>
      <ToolbarSection
        title="Dimensions"
        props={['width', 'height']}
        summary={({ width, height }: Record<string, unknown>) => {
          return `${width || 0} x ${height || 0}`;
        }}
      >
        <ToolbarItem propKey="width" type="text" label="Width" />
        <ToolbarItem propKey="height" type="text" label="Height" />
      </ToolbarSection>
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
        title="Background image"
        props={[
          'backgroundImageUrl',
          'backgroundImageSize',
          'backgroundImagePosition',
          'backgroundImageRepeat',
        ]}
        summary={({ backgroundImageUrl }: Record<string, unknown>) => {
          return backgroundImageUrl ? 'Image set' : 'None';
        }}
      >
        <ToolbarItem
          full={true}
          propKey="backgroundImageUrl"
          type="text"
          label="Image URL"
        />
        <ToolbarItem propKey="backgroundImageSize" type="select" label="Size">
          <option value="cover">cover</option>
          <option value="contain">contain</option>
          <option value="auto">auto</option>
        </ToolbarItem>
        <ToolbarItem
          propKey="backgroundImagePosition"
          type="select"
          label="Position"
        >
          <option value="center">center</option>
          <option value="top">top</option>
          <option value="right">right</option>
          <option value="bottom">bottom</option>
          <option value="left">left</option>
        </ToolbarItem>
        <ToolbarItem
          propKey="backgroundImageRepeat"
          type="select"
          label="Repeat"
        >
          <option value="no-repeat">no-repeat</option>
          <option value="repeat">repeat</option>
          <option value="repeat-x">repeat-x</option>
          <option value="repeat-y">repeat-y</option>
        </ToolbarItem>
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
      <ToolbarSection
        title="Padding"
        props={['padding']}
        summary={({ padding }: Record<string, unknown>) => {
          const paddingValue = padding as number[] | undefined;
          return `${paddingValue?.[0] || 0}px ${paddingValue?.[1] || 0}px ${
            paddingValue?.[2] || 0
          }px ${paddingValue?.[3] || 0}px`;
        }}
      >
        <ToolbarItem propKey="padding" index={0} type="slider" label="Top" />
        <ToolbarItem propKey="padding" index={1} type="slider" label="Right" />
        <ToolbarItem propKey="padding" index={2} type="slider" label="Bottom" />
        <ToolbarItem propKey="padding" index={3} type="slider" label="Left" />
      </ToolbarSection>
      <ToolbarSection title="Decoration" props={['radius', 'shadow']}>
        <ToolbarItem
          full={true}
          propKey="radius"
          type="slider"
          label="Radius"
        />
        <ToolbarItem
          full={true}
          propKey="shadow"
          type="slider"
          label="Shadow"
        />
      </ToolbarSection>
      <ToolbarSection title="Alignment">
        <ToolbarItem
          propKey="flexDirection"
          type="radio"
          label="Flex Direction"
        >
          <ToolbarRadio value="row" label="Row" />
          <ToolbarRadio value="column" label="Column" />
        </ToolbarItem>
        <ToolbarItem propKey="fillSpace" type="radio" label="Fill space">
          <ToolbarRadio value="yes" label="Yes" />
          <ToolbarRadio value="no" label="No" />
        </ToolbarItem>
        <ToolbarItem propKey="alignItems" type="radio" label="Align Items">
          <ToolbarRadio value="flex-start" label="Flex start" />
          <ToolbarRadio value="center" label="Center" />
          <ToolbarRadio value="flex-end" label="Flex end" />
        </ToolbarItem>
        <ToolbarItem
          propKey="justifyContent"
          type="radio"
          label="Justify Content"
        >
          <ToolbarRadio value="flex-start" label="Flex start" />
          <ToolbarRadio value="center" label="Center" />
          <ToolbarRadio value="flex-end" label="Flex end" />
        </ToolbarItem>
      </ToolbarSection>
    </React.Fragment>
  );
};
