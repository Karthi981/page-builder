'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { ToolbarSection, ToolbarItem } from '../../editor';
import { 
  UnitInput,
  AdvancedSection,
  AdvancedSettings 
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

const ButtonsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ButtonItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
`;

const ButtonHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const GripIcon = styled.div`
  color: #9ca3af;
  cursor: grab;
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const DeleteButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #9ca3af;
  cursor: pointer;
  transition: all 0.2s;
  margin-left: auto;

  &:hover {
    background: #fee2e2;
    color: #ef4444;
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
  padding: 10px;
  border: 1px dashed #e0e0e0;
  border-radius: 6px;
  background: #fafafa;
  color: #666;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #3b82f6;
    color: #3b82f6;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

interface ButtonItemData {
  id: string;
  text: string;
  link: string;
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
}

export function ButtonGroupSettings() {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props,
  }));

  const buttons: ButtonItemData[] = props.buttons || [];

  const handleAdvancedChange = (value: AdvancedSettings) => {
    setProp((p: Record<string, unknown>) => { p.advanced = value; });
  };

  const addButton = () => {
    const newButton: ButtonItemData = {
      id: Date.now().toString(),
      text: 'New Button',
      link: '#',
      variant: 'primary',
    };
    setProp((p: Record<string, unknown>) => {
      p.buttons = [...buttons, newButton];
    });
  };

  const updateButton = (id: string, updates: Partial<ButtonItemData>) => {
    setProp((p: Record<string, unknown>) => {
      p.buttons = buttons.map((btn: ButtonItemData) => 
        btn.id === id ? { ...btn, ...updates } : btn
      );
    });
  };

  const removeButton = (id: string) => {
    setProp((p: Record<string, unknown>) => {
      p.buttons = buttons.filter((btn: ButtonItemData) => btn.id !== id);
    });
  };

  return (
    <div>
      <ToolbarSection title="Buttons" props={['buttons']}>
        <ButtonsList>
          {buttons.map((button: ButtonItemData) => (
            <ButtonItem key={button.id}>
              <ButtonHeader>
                <GripIcon>
                  <GripVertical />
                </GripIcon>
                <Input
                  type="text"
                  value={button.text}
                  onChange={(e) => updateButton(button.id, { text: e.target.value })}
                  placeholder="Button text"
                  style={{ flex: 1 }}
                />
                <DeleteButton onClick={() => removeButton(button.id)} type="button">
                  <Trash2 />
                </DeleteButton>
              </ButtonHeader>
              <Row>
                <Column>
                  <Label>Variant</Label>
                  <Select
                    value={button.variant}
                    onChange={(e) => updateButton(button.id, { variant: e.target.value as ButtonItemData['variant'] })}
                  >
                    <option value="primary">Primary</option>
                    <option value="secondary">Secondary</option>
                    <option value="outline">Outline</option>
                    <option value="ghost">Ghost</option>
                  </Select>
                </Column>
              </Row>
              <Label>Link URL</Label>
              <Input
                type="text"
                value={button.link}
                onChange={(e) => updateButton(button.id, { link: e.target.value })}
                placeholder="https://..."
              />
            </ButtonItem>
          ))}
        </ButtonsList>
        <AddButton onClick={addButton} type="button" style={{ marginTop: 12 }}>
          <Plus /> Add Button
        </AddButton>
      </ToolbarSection>

      <ToolbarSection title="Layout" props={['gap', 'alignment', 'direction']}>
        <Row>
          <Column>
            <Label>Gap</Label>
            <UnitInput
              value={props.gap || '12px'}
              onChange={(value) => setProp((p: Record<string, unknown>) => { p.gap = value; })}
              units={['px', 'em', 'rem']}
            />
          </Column>
        </Row>
        <div style={{ marginTop: 12 }}>
          <ToolbarItem propKey="direction" type="radio" label="Direction">
            <ToolbarRadio value="horizontal" label="Horizontal" />
            <ToolbarRadio value="vertical" label="Vertical" />
          </ToolbarItem>
        </div>
        <ToolbarItem propKey="alignment" type="radio" label="Alignment">
          <ToolbarRadio value="left" label="Left" />
          <ToolbarRadio value="center" label="Center" />
          <ToolbarRadio value="right" label="Right" />
          <ToolbarRadio value="space-between" label="Space Between" />
        </ToolbarItem>
      </ToolbarSection>

      <ToolbarSection title="Button Style" props={['fontSize', 'padding', 'borderRadius']}>
        <Row>
          <Column>
            <Label>Font Size</Label>
            <UnitInput
              value={props.fontSize || '16px'}
              onChange={(value) => setProp((p: Record<string, unknown>) => { p.fontSize = value; })}
            />
          </Column>
          <Column>
            <Label>Border Radius</Label>
            <UnitInput
              value={props.borderRadius || '8px'}
              onChange={(value) => setProp((p: Record<string, unknown>) => { p.borderRadius = value; })}
              units={['px', '%']}
            />
          </Column>
        </Row>
        <div style={{ marginTop: 12 }}>
          <Label>Padding</Label>
          <Input
            type="text"
            value={props.padding || '12px 24px'}
            onChange={(e) => setProp((p: Record<string, unknown>) => { p.padding = e.target.value; })}
            placeholder="12px 24px"
          />
        </div>
      </ToolbarSection>

      <ToolbarSection title="Primary Style" props={['primaryBackground', 'primaryColor']}>
        <ToolbarItem full propKey="primaryBackground" type="color" label="Background" />
        <ToolbarItem full propKey="primaryColor" type="color" label="Text Color" />
      </ToolbarSection>

      <ToolbarSection title="Secondary Style" props={['secondaryBackground', 'secondaryColor']}>
        <ToolbarItem full propKey="secondaryBackground" type="color" label="Background" />
        <ToolbarItem full propKey="secondaryColor" type="color" label="Text Color" />
      </ToolbarSection>

      <ToolbarSection title="Outline Style" props={['outlineBorderColor', 'outlineColor']}>
        <ToolbarItem full propKey="outlineBorderColor" type="color" label="Border Color" />
        <ToolbarItem full propKey="outlineColor" type="color" label="Text Color" />
      </ToolbarSection>

      <ToolbarSection title="Ghost Style" props={['ghostColor']}>
        <ToolbarItem full propKey="ghostColor" type="color" label="Text Color" />
      </ToolbarSection>

      <ToolbarSection title="Hover Effects" props={['hoverScale', 'transitionDuration']}>
        <Row>
          <Column>
            <Label>Hover Scale</Label>
            <Input
              type="number"
              value={props.hoverScale || 1.02}
              onChange={(e) => setProp((p: Record<string, unknown>) => { p.hoverScale = parseFloat(e.target.value); })}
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
              onChange={(e) => setProp((p: Record<string, unknown>) => { p.transitionDuration = parseInt(e.target.value); })}
              step={50}
            />
          </Column>
        </Row>
      </ToolbarSection>

      <AdvancedSection
        value={props.advanced || { opacity: 100, zIndex: 0, customClasses: '', anchorId: '', customCSS: '' }}
        onChange={handleAdvancedChange}
      />
    </div>
  );
}
