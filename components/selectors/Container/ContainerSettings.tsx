import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';

import { ToolbarSection, ToolbarItem } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';
import {
  SpacingControl,
  SpacingValue,
  UnitInput,
  AdvancedSection,
  AdvancedSettings,
} from '../../editor/PropertyControls';

const Row = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-end;
`;

const Column = styled.div`
  flex: 1;
`;

const Label = styled.label`
  display: block;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: #6b7280;
  margin-bottom: 6px;
`;

const Select = styled.select`
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 13px;
  background: #fafafa;
  cursor: pointer;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    background: white;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 13px;
  background: #fafafa;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    background: white;
  }
`;

export const ContainerSettings = () => {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props,
  }));

  const handlePaddingChange = (value: SpacingValue) => {
    setProp((p: Record<string, unknown>) => {
      p.padding = value;
    });
  };

  const handleMarginChange = (value: SpacingValue) => {
    setProp((p: Record<string, unknown>) => {
      p.margin = value;
    });
  };

  const handleAdvancedChange = (value: AdvancedSettings) => {
    setProp((p: Record<string, unknown>) => {
      p.advanced = value;
    });
  };

  return (
    <React.Fragment>
      <ToolbarSection
        title="Dimensions"
        props={['width', 'height', 'minHeight', 'maxWidth']}
      >
        <Row>
          <Column>
            <Label>Width</Label>
            <Input
              type="text"
              value={props.width || '100%'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.width = e.target.value;
                })
              }
              placeholder="100%"
            />
          </Column>
          <Column>
            <Label>Height</Label>
            <Input
              type="text"
              value={props.height || 'auto'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.height = e.target.value;
                })
              }
              placeholder="auto"
            />
          </Column>
        </Row>
        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Min Height</Label>
            <Input
              type="text"
              value={props.minHeight || 'auto'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.minHeight = e.target.value;
                })
              }
              placeholder="auto"
            />
          </Column>
          <Column>
            <Label>Max Width</Label>
            <Input
              type="text"
              value={props.maxWidth || 'none'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.maxWidth = e.target.value;
                })
              }
              placeholder="none"
            />
          </Column>
        </Row>
      </ToolbarSection>

      <ToolbarSection title="Background" props={['background', 'color']}>
        <ToolbarItem full propKey="background" type="bg" label="Background" />
        <ToolbarItem full propKey="color" type="color" label="Text Color" />
      </ToolbarSection>

      <ToolbarSection
        title="Background Image"
        props={[
          'backgroundImageUrl',
          'backgroundImageSize',
          'backgroundImagePosition',
          'backgroundImageRepeat',
        ]}
      >
        <Label>Image URL</Label>
        <Input
          type="text"
          value={props.backgroundImageUrl || ''}
          onChange={(e) =>
            setProp((p: Record<string, unknown>) => {
              p.backgroundImageUrl = e.target.value;
            })
          }
          placeholder="https://..."
        />
        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Size</Label>
            <Select
              value={props.backgroundImageSize || 'cover'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.backgroundImageSize = e.target.value;
                })
              }
            >
              <option value="cover">Cover</option>
              <option value="contain">Contain</option>
              <option value="auto">Auto</option>
            </Select>
          </Column>
          <Column>
            <Label>Position</Label>
            <Select
              value={props.backgroundImagePosition || 'center'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.backgroundImagePosition = e.target.value;
                })
              }
            >
              <option value="center">Center</option>
              <option value="top">Top</option>
              <option value="bottom">Bottom</option>
              <option value="left">Left</option>
              <option value="right">Right</option>
            </Select>
          </Column>
        </Row>
      </ToolbarSection>

      <ToolbarSection
        title="Layout"
        props={['flexDirection', 'alignItems', 'justifyContent', 'gap']}
      >
        <ToolbarItem propKey="flexDirection" type="radio" label="Direction">
          <ToolbarRadio value="row" label="Row" />
          <ToolbarRadio value="column" label="Column" />
        </ToolbarItem>
        <ToolbarItem propKey="alignItems" type="radio" label="Align Items">
          <ToolbarRadio value="flex-start" label="Start" />
          <ToolbarRadio value="center" label="Center" />
          <ToolbarRadio value="flex-end" label="End" />
          <ToolbarRadio value="stretch" label="Stretch" />
        </ToolbarItem>
        <ToolbarItem propKey="justifyContent" type="radio" label="Justify">
          <ToolbarRadio value="flex-start" label="Start" />
          <ToolbarRadio value="center" label="Center" />
          <ToolbarRadio value="flex-end" label="End" />
          <ToolbarRadio value="space-between" label="Between" />
        </ToolbarItem>
        <div style={{ marginTop: 12 }}>
          <Label>Gap</Label>
          <UnitInput
            value={props.gap || '0px'}
            onChange={(value) =>
              setProp((p: Record<string, unknown>) => {
                p.gap = value;
              })
            }
            units={['px', 'em', 'rem', '%']}
          />
        </div>
        <ToolbarItem propKey="fillSpace" type="radio" label="Fill Space">
          <ToolbarRadio value="yes" label="Yes" />
          <ToolbarRadio value="no" label="No" />
        </ToolbarItem>
      </ToolbarSection>

      <ToolbarSection title="Padding" props={['padding']}>
        <SpacingControl
          value={
            props.padding || {
              top: '20px',
              right: '20px',
              bottom: '20px',
              left: '20px',
            }
          }
          onChange={handlePaddingChange}
          showPreview={true}
          previewType="padding"
        />
      </ToolbarSection>

      <ToolbarSection title="Margin" props={['margin']}>
        <SpacingControl
          value={
            props.margin || {
              top: '0px',
              right: '0px',
              bottom: '0px',
              left: '0px',
            }
          }
          onChange={handleMarginChange}
          showPreview={true}
          previewType="margin"
        />
      </ToolbarSection>

      <ToolbarSection title="Border & Effects" props={['radius', 'shadow']}>
        <Row>
          <Column>
            <Label>Border Radius</Label>
            <UnitInput
              value={props.radius || '0px'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.radius = value;
                })
              }
              units={['px', 'em', '%']}
            />
          </Column>
          <Column>
            <ToolbarItem
              full
              propKey="shadow"
              type="slider"
              label="Shadow"
              sliderOptions={{ min: 0, max: 50, step: 1 }}
            />
          </Column>
        </Row>
      </ToolbarSection>

      <ToolbarSection
        title="Overflow & Position"
        props={['overflow', 'position']}
      >
        <Row>
          <Column>
            <Label>Overflow</Label>
            <Select
              value={props.overflow || 'visible'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.overflow = e.target.value;
                })
              }
            >
              <option value="visible">Visible</option>
              <option value="hidden">Hidden</option>
              <option value="scroll">Scroll</option>
              <option value="auto">Auto</option>
            </Select>
          </Column>
          <Column>
            <Label>Position</Label>
            <Select
              value={props.position || 'relative'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.position = e.target.value;
                })
              }
            >
              <option value="static">Static</option>
              <option value="relative">Relative</option>
              <option value="absolute">Absolute</option>
              <option value="fixed">Fixed</option>
              <option value="sticky">Sticky</option>
            </Select>
          </Column>
        </Row>
      </ToolbarSection>

      <AdvancedSection
        value={
          props.advanced || {
            opacity: 100,
            zIndex: 0,
            customClasses: '',
            anchorId: '',
            customCSS: '',
          }
        }
        onChange={handleAdvancedChange}
      />
    </React.Fragment>
  );
};
