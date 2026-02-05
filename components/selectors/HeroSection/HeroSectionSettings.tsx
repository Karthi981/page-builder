'use client';

import React, { useState } from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import { ToolbarItem, ToolbarSection } from '../../editor';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';
import {
  UnitInput,
  SpacingControl,
  AdvancedSection,
  AdvancedSettings,
  SpacingValue,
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

const TabContainer = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
  padding: 4px;
  background: #f3f4f6;
  border-radius: 8px;
`;

const Tab = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 500;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  background: ${(props) => (props.$active ? 'white' : 'transparent')};
  color: ${(props) => (props.$active ? '#1f2937' : '#6b7280')};
  box-shadow: ${(props) =>
    props.$active ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'};

  &:hover {
    color: #1f2937;
  }
`;

export const HeroSectionSettings = () => {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props,
  }));

  const [bgTab, setBgTab] = useState(props.backgroundType || 'solid');

  const handleAdvancedChange = (value: AdvancedSettings) => {
    setProp((p: Record<string, unknown>) => {
      p.advanced = value;
    });
  };

  return (
    <div>
      <ToolbarSection
        title="Layout"
        props={['layout', 'minHeight', 'maxWidth']}
      >
        <ToolbarItem propKey="layout" type="radio" label="Layout Style">
          <ToolbarRadio value="centered" label="Centered" />
          <ToolbarRadio value="left-aligned" label="Left" />
          <ToolbarRadio value="split" label="Split" />
        </ToolbarItem>
        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Min Height</Label>
            <UnitInput
              value={props.minHeight || '500px'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.minHeight = value;
                })
              }
              units={['px', 'vh', '%']}
            />
          </Column>
          <Column>
            <Label>Max Width</Label>
            <UnitInput
              value={props.maxWidth || '1200px'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.maxWidth = value;
                })
              }
              units={['px', '%']}
            />
          </Column>
        </Row>
      </ToolbarSection>

      <ToolbarSection
        title="Background"
        props={[
          'backgroundType',
          'background',
          'gradientStart',
          'gradientEnd',
          'gradientAngle',
          'backgroundImage',
          'backgroundOverlay',
        ]}
      >
        <TabContainer>
          <Tab
            $active={bgTab === 'solid'}
            onClick={() => {
              setBgTab('solid');
              setProp((p: Record<string, unknown>) => {
                p.backgroundType = 'solid';
              });
            }}
          >
            Solid
          </Tab>
          <Tab
            $active={bgTab === 'gradient'}
            onClick={() => {
              setBgTab('gradient');
              setProp((p: Record<string, unknown>) => {
                p.backgroundType = 'gradient';
              });
            }}
          >
            Gradient
          </Tab>
          <Tab
            $active={bgTab === 'image'}
            onClick={() => {
              setBgTab('image');
              setProp((p: Record<string, unknown>) => {
                p.backgroundType = 'image';
              });
            }}
          >
            Image
          </Tab>
        </TabContainer>

        {bgTab === 'solid' && (
          <ToolbarItem
            full
            propKey="background"
            type="bg"
            label="Background Color"
          />
        )}

        {bgTab === 'gradient' && (
          <>
            <ToolbarItem
              full
              propKey="gradientStart"
              type="color"
              label="Start Color"
            />
            <ToolbarItem
              full
              propKey="gradientEnd"
              type="color"
              label="End Color"
            />
            <Label style={{ marginTop: 12 }}>Angle</Label>
            <Input
              type="number"
              value={props.gradientAngle || 135}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.gradientAngle = parseInt(e.target.value);
                })
              }
              min={0}
              max={360}
            />
          </>
        )}

        {bgTab === 'image' && (
          <>
            <Label>Image URL</Label>
            <Input
              type="text"
              value={props.backgroundImage || ''}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.backgroundImage = e.target.value;
                })
              }
              placeholder="https://..."
            />
            <div style={{ marginTop: 12 }}>
              <ToolbarItem
                full
                propKey="backgroundOverlay"
                type="color"
                label="Overlay Color"
              />
            </div>
          </>
        )}
      </ToolbarSection>

      <ToolbarSection
        title="Border & Shadow"
        props={['borderRadius', 'borderWidth', 'borderColor', 'shadow']}
      >
        <Row>
          <Column>
            <Label>Border Radius</Label>
            <UnitInput
              value={props.borderRadius || '0px'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.borderRadius = value;
                })
              }
              units={['px', '%']}
            />
          </Column>
          <Column>
            <Label>Border Width</Label>
            <UnitInput
              value={props.borderWidth || '0px'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.borderWidth = value;
                })
              }
              units={['px']}
            />
          </Column>
        </Row>
        <div style={{ marginTop: 12 }}>
          <ToolbarItem
            full
            propKey="borderColor"
            type="color"
            label="Border Color"
          />
        </div>
        <div style={{ marginTop: 12 }}>
          <Label>Shadow</Label>
          <Select
            value={props.shadow || 'none'}
            onChange={(e) =>
              setProp((p: Record<string, unknown>) => {
                p.shadow = e.target.value;
              })
            }
          >
            <option value="none">None</option>
            <option value="sm">Small</option>
            <option value="md">Medium</option>
            <option value="lg">Large</option>
            <option value="xl">Extra Large</option>
          </Select>
        </div>
      </ToolbarSection>

      <ToolbarSection title="Padding" props={['padding']}>
        <SpacingControl
          value={
            props.padding || {
              top: '80px',
              right: '24px',
              bottom: '80px',
              left: '24px',
            }
          }
          onChange={(value: SpacingValue) =>
            setProp((p: Record<string, unknown>) => {
              p.padding = value;
            })
          }
          label="Padding"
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
          onChange={(value: SpacingValue) =>
            setProp((p: Record<string, unknown>) => {
              p.margin = value;
            })
          }
          label="Margin"
          showPreview={true}
          previewType="margin"
        />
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
    </div>
  );
};
