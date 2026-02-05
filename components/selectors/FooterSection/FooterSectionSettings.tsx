'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import { ToolbarSection } from '../../editor';
import {
  UnitInput,
  SpacingControl,
  AdvancedSection,
  AdvancedSettings,
  SpacingValue,
} from '../../editor/PropertyControls';

const Label = styled.label`
  display: block;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: #6b7280;
  margin-bottom: 6px;
`;

const Row = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-end;
`;

const Column = styled.div`
  flex: 1;
`;

export const FooterSectionSettings = () => {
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
      <ToolbarSection
        title="Layout"
        props={['maxWidth', 'gap']}
      >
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

        <div style={{ marginTop: 12 }}>
          <Label>Gap</Label>
          <UnitInput
            value={props.gap || '32px'}
            onChange={(value) =>
              setProp((p: Record<string, unknown>) => {
                p.gap = value;
              })
            }
            units={['px', 'em', 'rem']}
          />
        </div>
      </ToolbarSection>

      <ToolbarSection
        title="Background & Border"
        props={['background', 'borderTopWidth', 'borderTopColor']}
      >
        <ToolbarItem
          full
          propKey="background"
          type="bg"
          label="Background Color"
        />
        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Border Top</Label>
            <UnitInput
              value={props.borderTopWidth || '1px'}
              onChange={(value) =>
                setProp((p: Record<string, unknown>) => {
                  p.borderTopWidth = value;
                })
              }
              units={['px']}
            />
          </Column>
        </Row>
        <div style={{ marginTop: 12 }}>
          <ToolbarItem
            full
            propKey="borderTopColor"
            type="color"
            label="Border Color"
          />
        </div>
      </ToolbarSection>

      <ToolbarSection title="Padding" props={['padding']}>
        <SpacingControl
          value={
            props.padding || {
              top: '48px',
              right: '24px',
              bottom: '48px',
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
