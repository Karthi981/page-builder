'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';
import {
  SpacingControl,
  SpacingValue,
  UnitInput,
  AdvancedSection,
  AdvancedSettings,
} from '../../editor/PropertyControls';
import { AlignLeft, AlignCenter, AlignRight, AlignJustify } from 'lucide-react';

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

const AlignmentGroup = styled.div`
  display: flex;
  gap: 4px;
`;

const AlignButton = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid ${({ $active }) => ($active ? '#3b82f6' : '#e0e0e0')};
  border-radius: 6px;
  background: ${({ $active }) => ($active ? '#eff6ff' : '#fafafa')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#666')};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #3b82f6;
    background: #eff6ff;
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

export function HeadingSettings() {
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
    <div>
      <ToolbarSection
        title="Typography"
        props={['level', 'fontSize', 'fontWeight', 'textAlign']}
      >
        <Row>
          <Column>
            <Label>Heading Level</Label>
            <Select
              value={props.level || 'h2'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.level = e.target.value;
                })
              }
            >
              <option value="h1">H1</option>
              <option value="h2">H2</option>
              <option value="h3">H3</option>
              <option value="h4">H4</option>
              <option value="h5">H5</option>
              <option value="h6">H6</option>
            </Select>
          </Column>
          <Column>
            <Label>Font Size</Label>
            <UnitInput
              value={props.fontSize || '40px'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.fontSize = value;
                })
              }
              units={['px', 'em', 'rem', '%']}
            />
          </Column>
        </Row>

        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Font Weight</Label>
            <Select
              value={props.fontWeight || '700'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.fontWeight = e.target.value;
                })
              }
            >
              <option value="300">Light (300)</option>
              <option value="400">Regular (400)</option>
              <option value="500">Medium (500)</option>
              <option value="600">Semi-Bold (600)</option>
              <option value="700">Bold (700)</option>
              <option value="800">Extra Bold (800)</option>
              <option value="900">Black (900)</option>
            </Select>
          </Column>
          <Column>
            <Label>Text Transform</Label>
            <Select
              value={props.textTransform || 'none'}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.textTransform = e.target.value;
                })
              }
            >
              <option value="none">None</option>
              <option value="uppercase">UPPERCASE</option>
              <option value="lowercase">lowercase</option>
              <option value="capitalize">Capitalize</option>
            </Select>
          </Column>
        </Row>

        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Text Alignment</Label>
            <AlignmentGroup>
              <AlignButton
                $active={props.textAlign === 'left'}
                onClick={() =>
                  setProp((p: Record<string, unknown>) => {
                    p.textAlign = 'left';
                  })
                }
                type="button"
              >
                <AlignLeft />
              </AlignButton>
              <AlignButton
                $active={props.textAlign === 'center'}
                onClick={() =>
                  setProp((p: Record<string, unknown>) => {
                    p.textAlign = 'center';
                  })
                }
                type="button"
              >
                <AlignCenter />
              </AlignButton>
              <AlignButton
                $active={props.textAlign === 'right'}
                onClick={() =>
                  setProp((p: Record<string, unknown>) => {
                    p.textAlign = 'right';
                  })
                }
                type="button"
              >
                <AlignRight />
              </AlignButton>
              <AlignButton
                $active={props.textAlign === 'justify'}
                onClick={() =>
                  setProp((p: Record<string, unknown>) => {
                    p.textAlign = 'justify';
                  })
                }
                type="button"
              >
                <AlignJustify />
              </AlignButton>
            </AlignmentGroup>
          </Column>
        </Row>

        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Line Height</Label>
            <UnitInput
              value={props.lineHeight || '1.2'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.lineHeight = value;
                })
              }
              units={['px', 'em', '%']}
              step={0.1}
            />
          </Column>
          <Column>
            <Label>Letter Spacing</Label>
            <UnitInput
              value={props.letterSpacing || '0px'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.letterSpacing = value;
                })
              }
              units={['px', 'em']}
              step={0.5}
            />
          </Column>
        </Row>
      </ToolbarSection>

      <ToolbarSection title="Colors" props={['color', 'background']}>
        <ToolbarItem full label="Text Color" propKey="color" type="color" />
        <ToolbarItem
          full
          label="Background"
          propKey="background"
          type="color"
        />
      </ToolbarSection>

      <ToolbarSection title="Padding" props={['padding']}>
        <SpacingControl
          value={
            props.padding || {
              top: '0px',
              right: '0px',
              bottom: '0px',
              left: '0px',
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
              bottom: '16px',
              left: '0px',
            }
          }
          onChange={handleMarginChange}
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
}
