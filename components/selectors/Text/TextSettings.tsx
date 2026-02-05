import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import { AlignLeft, AlignCenter, AlignRight, AlignJustify } from 'lucide-react';

import { ToolbarSection, ToolbarItem } from '../../editor';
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

export const TextSettings = () => {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props,
  }));

  const handleMarginChange = (value: SpacingValue) => {
    setProp((p: Record<string, unknown>) => {
      p.margin = value;
    });
  };

  const handlePaddingChange = (value: SpacingValue) => {
    setProp((p: Record<string, unknown>) => {
      p.padding = value;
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
        title="Typography"
        props={[
          'fontSize',
          'fontWeight',
          'textAlign',
          'lineHeight',
          'letterSpacing',
        ]}
      >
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
              units={['px', 'em', 'rem', '%']}
            />
          </Column>
          <Column>
            <Label>Font Weight</Label>
            <Select
              value={props.fontWeight || '400'}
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
            </Select>
          </Column>
        </Row>

        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Line Height</Label>
            <UnitInput
              value={props.lineHeight || '1.6'}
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
      </ToolbarSection>

      <ToolbarSection title="Appearance" props={['color', 'shadow']}>
        <ToolbarItem
          full={true}
          propKey="color"
          type="color"
          label="Text Color"
        />
        <ToolbarItem
          full={true}
          propKey="shadow"
          type="slider"
          label="Text Shadow"
          sliderOptions={{ min: 0, max: 100, step: 1 }}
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
    </React.Fragment>
  );
};
