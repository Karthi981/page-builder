'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import { ToolbarSection, ToolbarItem } from '../../editor';
import {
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

export function IconBoxSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props,
  }));

  const handleAdvancedChange = (value: AdvancedSettings) => {
    setProp((p: Record<string, unknown>) => {
      p.advanced = value;
    });
  };

  return (
    <div>
      <ToolbarSection title="Icon" props={['icon', 'size']}>
        <Label>Icon (emoji or HTML)</Label>
        <Input
          type="text"
          value={props.icon || '⚡'}
          onChange={(e) =>
            setProp((p: Record<string, unknown>) => {
              p.icon = e.target.value;
            })
          }
          placeholder="⚡ or <svg>...</svg>"
        />
        <div style={{ marginTop: 12 }}>
          <Label>Size</Label>
          <UnitInput
            value={props.size || '64px'}
            onChange={(value) =>
              setProp((p: Record<string, unknown>) => {
                p.size = value;
              })
            }
            units={['px', 'em', 'rem']}
          />
        </div>
      </ToolbarSection>

      <ToolbarSection title="Colors" props={['iconColor', 'backgroundColor']}>
        <ToolbarItem full propKey="iconColor" type="color" label="Icon Color" />
        <ToolbarItem
          full
          propKey="backgroundColor"
          type="color"
          label="Background"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Border"
        props={['borderRadius', 'borderWidth', 'borderColor']}
      >
        <Row>
          <Column>
            <Label>Border Radius</Label>
            <UnitInput
              value={props.borderRadius || '12px'}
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
      </ToolbarSection>

      <ToolbarSection
        title="Effects"
        props={['shadow', 'hoverScale', 'hoverBackgroundColor']}
      >
        <ToolbarItem
          full
          propKey="shadow"
          type="slider"
          label="Shadow"
          sliderOptions={{ min: 0, max: 20, step: 1 }}
        />
        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Hover Scale</Label>
            <Input
              type="number"
              value={props.hoverScale || 1}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.hoverScale = parseFloat(e.target.value);
                })
              }
              step={0.01}
              min={0.9}
              max={1.2}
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
            />
          </Column>
        </Row>
        <div style={{ marginTop: 12 }}>
          <ToolbarItem
            full
            propKey="hoverBackgroundColor"
            type="color"
            label="Hover Background"
          />
        </div>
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
