'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import { Plus, Trash2, Check, X } from 'lucide-react';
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

const FeaturesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FeatureRow = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const FeatureInput = styled.input`
  flex: 1;
  padding: 8px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 13px;
  background: #fafafa;
`;

const IconButton = styled.button<{
  $active?: boolean;
  $variant?: 'success' | 'danger' | 'default';
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid
    ${({ $variant, $active }) =>
      $active && $variant === 'success'
        ? '#10b981'
        : $active && $variant === 'danger'
          ? '#ef4444'
          : '#e0e0e0'};
  border-radius: 6px;
  background: ${({ $variant, $active }) =>
    $active && $variant === 'success'
      ? '#ecfdf5'
      : $active && $variant === 'danger'
        ? '#fef2f2'
        : '#fafafa'};
  color: ${({ $variant, $active }) =>
    $active && $variant === 'success'
      ? '#10b981'
      : $active && $variant === 'danger'
        ? '#ef4444'
        : '#666'};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: ${({ $variant }) =>
      $variant === 'success'
        ? '#10b981'
        : $variant === 'danger'
          ? '#ef4444'
          : '#3b82f6'};
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 8px;
  border: 1px dashed #e0e0e0;
  border-radius: 6px;
  background: #fafafa;
  color: #666;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: 8px;

  &:hover {
    border-color: #3b82f6;
    color: #3b82f6;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const Checkbox = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 13px;
  color: #374151;

  input {
    width: 16px;
    height: 16px;
    cursor: pointer;
  }
`;

interface PricingFeature {
  id: string;
  text: string;
  included: boolean;
}

export function PricingCardSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props,
  }));

  const features: PricingFeature[] = props.features || [];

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

  const addFeature = () => {
    const newFeature: PricingFeature = {
      id: Date.now().toString(),
      text: 'New feature',
      included: true,
    };
    setProp((p: Record<string, unknown>) => {
      p.features = [...features, newFeature];
    });
  };

  const updateFeature = (id: string, updates: Partial<PricingFeature>) => {
    setProp((p: Record<string, unknown>) => {
      p.features = features.map((f: PricingFeature) =>
        f.id === id ? { ...f, ...updates } : f,
      );
    });
  };

  const removeFeature = (id: string) => {
    setProp((p: Record<string, unknown>) => {
      p.features = features.filter((f: PricingFeature) => f.id !== id);
    });
  };

  return (
    <div>
      <ToolbarSection
        title="Plan Info"
        props={['planName', 'price', 'period', 'description']}
      >
        <Label>Plan Name</Label>
        <Input
          type="text"
          value={props.planName || ''}
          onChange={(e) =>
            setProp((p: Record<string, unknown>) => {
              p.planName = e.target.value;
            })
          }
        />
        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Price</Label>
            <Input
              type="text"
              value={props.price || ''}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.price = e.target.value;
                })
              }
            />
          </Column>
          <Column>
            <Label>Period</Label>
            <Input
              type="text"
              value={props.period || ''}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.period = e.target.value;
                })
              }
            />
          </Column>
        </Row>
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

      <ToolbarSection title="Features" props={['features']}>
        <FeaturesList>
          {features.map((feature: PricingFeature) => (
            <FeatureRow key={feature.id}>
              <FeatureInput
                type="text"
                value={feature.text}
                onChange={(e) =>
                  updateFeature(feature.id, { text: e.target.value })
                }
              />
              <IconButton
                $active={feature.included}
                $variant="success"
                onClick={() => updateFeature(feature.id, { included: true })}
                type="button"
                title="Included"
              >
                <Check />
              </IconButton>
              <IconButton
                $active={!feature.included}
                $variant="danger"
                onClick={() => updateFeature(feature.id, { included: false })}
                type="button"
                title="Not included"
              >
                <X />
              </IconButton>
              <IconButton
                onClick={() => removeFeature(feature.id)}
                type="button"
                title="Remove"
              >
                <Trash2 />
              </IconButton>
            </FeatureRow>
          ))}
        </FeaturesList>
        <AddButton onClick={addFeature} type="button">
          <Plus /> Add Feature
        </AddButton>
      </ToolbarSection>

      <ToolbarSection title="Button" props={['buttonText', 'buttonLink']}>
        <Label>Button Text</Label>
        <Input
          type="text"
          value={props.buttonText || ''}
          onChange={(e) =>
            setProp((p: Record<string, unknown>) => {
              p.buttonText = e.target.value;
            })
          }
        />
        <div style={{ marginTop: 12 }}>
          <Label>Button Link</Label>
          <Input
            type="text"
            value={props.buttonLink || ''}
            onChange={(e) =>
              setProp((p: Record<string, unknown>) => {
                p.buttonLink = e.target.value;
              })
            }
          />
        </div>
      </ToolbarSection>

      <ToolbarSection title="Featured" props={['featured', 'featuredLabel']}>
        <Checkbox>
          <input
            type="checkbox"
            checked={props.featured || false}
            onChange={(e) =>
              setProp((p: Record<string, unknown>) => {
                p.featured = e.target.checked;
              })
            }
          />
          Mark as Featured
        </Checkbox>
        {props.featured && (
          <div style={{ marginTop: 12 }}>
            <Label>Featured Label</Label>
            <Input
              type="text"
              value={props.featuredLabel || ''}
              onChange={(e) =>
                setProp((p: Record<string, unknown>) => {
                  p.featuredLabel = e.target.value;
                })
              }
            />
          </div>
        )}
      </ToolbarSection>

      <ToolbarSection
        title="Colors"
        props={['background', 'headerBackground', 'textColor', 'priceColor']}
      >
        <ToolbarItem
          full
          propKey="background"
          type="color"
          label="Background"
        />
        <ToolbarItem
          full
          propKey="headerBackground"
          type="color"
          label="Header Background"
        />
        <ToolbarItem full propKey="textColor" type="color" label="Text Color" />
        <ToolbarItem
          full
          propKey="priceColor"
          type="color"
          label="Price Color"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Button Colors"
        props={['buttonBackground', 'buttonTextColor']}
      >
        <ToolbarItem
          full
          propKey="buttonBackground"
          type="color"
          label="Button Background"
        />
        <ToolbarItem
          full
          propKey="buttonTextColor"
          type="color"
          label="Button Text"
        />
      </ToolbarSection>

      <ToolbarSection title="Card Style" props={['borderRadius', 'shadow']}>
        <Row>
          <Column>
            <Label>Border Radius</Label>
            <UnitInput
              value={props.borderRadius || '16px'}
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
