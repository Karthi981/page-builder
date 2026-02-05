import React, { useState } from 'react';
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

const TabContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 16px;
`;

const Tab = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 10px 16px;
  background: ${({ $active }) => ($active ? '#fff' : '#f9fafb')};
  border: none;
  border-bottom: 2px solid
    ${({ $active }) => ($active ? '#3b82f6' : 'transparent')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#6b7280')};
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    color: #3b82f6;
  }
`;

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

export const ButtonSettings = () => {
  const [activeTab, setActiveTab] = useState<'normal' | 'hover'>('normal');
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
      <TabContainer>
        <Tab
          $active={activeTab === 'normal'}
          onClick={() => setActiveTab('normal')}
          type="button"
        >
          Normal
        </Tab>
        <Tab
          $active={activeTab === 'hover'}
          onClick={() => setActiveTab('hover')}
          type="button"
        >
          Hover
        </Tab>
      </TabContainer>

      {activeTab === 'normal' ? (
        <>
          <ToolbarSection title="Content" props={['text']}>
            <ToolbarItem full propKey="text" type="text" label="Button Text" />
          </ToolbarSection>

          <ToolbarSection title="Typography" props={['fontSize', 'fontWeight']}>
            <Row>
              <Column>
                <Label>Font Size</Label>
                <UnitInput
                  value={props.fontSize || '16px'}
                  onChange={(value) =>
                    setProp((p: Record<string, unknown>) => {
                      p.fontSize = value;
                    })
                  }
                  units={['px', 'em', 'rem']}
                />
              </Column>
              <Column>
                <Label>Font Weight</Label>
                <Select
                  value={props.fontWeight || '600'}
                  onChange={(e) =>
                    setProp((p: Record<string, unknown>) => {
                      p.fontWeight = e.target.value;
                    })
                  }
                >
                  <option value="400">Regular</option>
                  <option value="500">Medium</option>
                  <option value="600">Semi-Bold</option>
                  <option value="700">Bold</option>
                </Select>
              </Column>
            </Row>
          </ToolbarSection>

          <ToolbarSection title="Colors" props={['background', 'color']}>
            <ToolbarItem
              full
              propKey="background"
              type="color"
              label="Background"
            />
            <ToolbarItem full propKey="color" type="color" label="Text Color" />
          </ToolbarSection>

          <ToolbarSection title="Style" props={['variant', 'widthMode']}>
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

            {props.widthMode === 'custom' && (
              <div style={{ marginTop: 12 }}>
                <Label>Custom Width</Label>
                <Input
                  type="text"
                  value={props.customWidth || '200px'}
                  onChange={(e) =>
                    setProp((p: Record<string, unknown>) => {
                      p.customWidth = e.target.value;
                    })
                  }
                  placeholder="200px"
                />
              </div>
            )}
          </ToolbarSection>

          <ToolbarSection
            title="Border"
            props={['radius', 'borderWidth', 'borderColor']}
          >
            <Row>
              <Column>
                <Label>Border Radius</Label>
                <UnitInput
                  value={props.radius || '8px'}
                  onChange={(value) =>
                    setProp((p: Record<string, unknown>) => {
                      p.radius = value;
                    })
                  }
                  units={['px', 'em', '%']}
                />
              </Column>
              <Column>
                <Label>Border Width</Label>
                <UnitInput
                  value={props.borderWidth || '2px'}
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
          </ToolbarSection>

          <ToolbarSection title="Padding" props={['padding']}>
            <SpacingControl
              value={
                props.padding || {
                  top: '12px',
                  right: '28px',
                  bottom: '12px',
                  left: '28px',
                }
              }
              onChange={handlePaddingChange}
              showPreview={false}
            />
          </ToolbarSection>

          <ToolbarSection title="Margin" props={['margin']}>
            <SpacingControl
              value={
                props.margin || {
                  top: '8px',
                  right: '0px',
                  bottom: '8px',
                  left: '0px',
                }
              }
              onChange={handleMarginChange}
              showPreview={false}
            />
          </ToolbarSection>
        </>
      ) : (
        <>
          <ToolbarSection
            title="Hover Colors"
            props={['hoverBackground', 'hoverColor']}
          >
            <ToolbarItem
              full
              propKey="hoverBackground"
              type="color"
              label="Background"
            />
            <ToolbarItem
              full
              propKey="hoverColor"
              type="color"
              label="Text Color"
            />
            <ToolbarItem
              full
              propKey="hoverBorderColor"
              type="color"
              label="Border Color"
            />
          </ToolbarSection>

          <ToolbarSection
            title="Hover Effects"
            props={['hoverScale', 'transitionDuration']}
          >
            <Row>
              <Column>
                <Label>Scale</Label>
                <Input
                  type="number"
                  value={props.hoverScale || 1}
                  onChange={(e) =>
                    setProp((p: Record<string, unknown>) => {
                      p.hoverScale = parseFloat(e.target.value);
                    })
                  }
                  step={0.01}
                  min={0.5}
                  max={1.5}
                />
              </Column>
              <Column>
                <Label>Transition (ms)</Label>
                <Input
                  type="number"
                  value={props.transitionDuration || 200}
                  onChange={(e) =>
                    setProp((p: Record<string, unknown>) => {
                      p.transitionDuration = parseInt(e.target.value);
                    })
                  }
                  step={50}
                  min={0}
                  max={1000}
                />
              </Column>
            </Row>
          </ToolbarSection>
        </>
      )}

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
