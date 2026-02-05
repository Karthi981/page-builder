'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import { ToolbarSection, ToolbarItem } from '../../editor';
import {
  SpacingControl,
  SpacingValue,
  UnitInput,
  AdvancedSection,
  AdvancedSettings,
} from '../../editor/PropertyControls';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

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

export function FeatureCardSettings() {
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

  const handleAdvancedChange = (value: AdvancedSettings) => {
    setProp((p: Record<string, unknown>) => {
      p.advanced = value;
    });
  };

  return (
    <div>
      <ToolbarSection title="Content" props={['icon', 'title', 'description']}>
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
          <Label>Title</Label>
          <Input
            type="text"
            value={props.title || ''}
            onChange={(e) =>
              setProp((p: Record<string, unknown>) => {
                p.title = e.target.value;
              })
            }
          />
        </div>
        <div style={{ marginTop: 12 }}>
          <Label>Description</Label>
          <Input
            type="text"
            value={props.description || ''}
            onChange={(e) =>
              setProp((p: Record<string, unknown>) => {
                p.description = e.target.value;
              })
            }
          />
        </div>
      </ToolbarSection>

      <ToolbarSection
        title="Icon Style"
        props={['iconSize', 'iconColor', 'iconBackground']}
      >
        <Label>Icon Size</Label>
        <UnitInput
          value={props.iconSize || '64px'}
          onChange={(value) =>
            setProp((p: Record<string, unknown>) => {
              p.iconSize = value;
            })
          }
          units={['px', 'em', 'rem']}
        />
        <div style={{ marginTop: 12 }}>
          <ToolbarItem
            full
            propKey="iconColor"
            type="color"
            label="Icon Color"
          />
        </div>
        <div style={{ marginTop: 12 }}>
          <ToolbarItem
            full
            propKey="iconBackground"
            type="color"
            label="Icon Background"
          />
        </div>
      </ToolbarSection>

      <ToolbarSection
        title="Typography"
        props={['titleColor', 'descriptionColor']}
      >
        <ToolbarItem
          full
          propKey="titleColor"
          type="color"
          label="Title Color"
        />
        <ToolbarItem
          full
          propKey="descriptionColor"
          type="color"
          label="Description Color"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Card Style"
        props={['background', 'borderRadius', 'shadow', 'textAlign']}
      >
        <ToolbarItem
          full
          propKey="background"
          type="color"
          label="Background"
        />
        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Border Radius</Label>
            <UnitInput
              value={props.borderRadius || '12px'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.borderRadius = value;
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
              sliderOptions={{ min: 0, max: 30, step: 1 }}
            />
          </Column>
        </Row>
        <div style={{ marginTop: 12 }}>
          <ToolbarItem propKey="textAlign" type="radio" label="Text Align">
            <ToolbarRadio value="left" label="Left" />
            <ToolbarRadio value="center" label="Center" />
            <ToolbarRadio value="right" label="Right" />
          </ToolbarItem>
        </div>
      </ToolbarSection>

      <ToolbarSection title="Padding" props={['padding']}>
        <SpacingControl
          value={
            props.padding || {
              top: '32px',
              right: '24px',
              bottom: '32px',
              left: '24px',
            }
          }
          onChange={handlePaddingChange}
          showPreview={false}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Hover Effects"
        props={['hoverScale', 'transitionDuration']}
      >
        <Row>
          <Column>
            <Label>Scale on Hover</Label>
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
