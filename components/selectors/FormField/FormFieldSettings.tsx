'use client';

import React, { useCallback } from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';
import { Plus, Trash2, GripVertical } from 'lucide-react';

// Options Editor Component
const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
`;

const OptionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;

  &:hover {
    border-color: #3b82f6;
  }
`;

const DragHandle = styled.div`
  cursor: grab;
  color: #94a3b8;
  display: flex;

  svg {
    width: 12px;
    height: 12px;
  }
`;

const OptionInput = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  font-size: 11px;
  padding: 4px;

  &:focus {
    outline: none;
    background: #f1f5f9;
    border-radius: 4px;
  }
`;

const DeleteBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: #94a3b8;
  cursor: pointer;

  &:hover {
    background: #fef2f2;
    color: #ef4444;
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;

const AddOptionBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px;
  border: 2px dashed #e2e8f0;
  border-radius: 6px;
  background: transparent;
  color: #64748b;
  font-size: 11px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
    color: #3b82f6;
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;

const OptionsEditor: React.FC = () => {
  const {
    actions: { setProp },
    options,
    fieldType,
  } = useNode((node) => ({
    options: node.data.props.options || [],
    fieldType: node.data.props.fieldType || 'text',
  }));

  const showOptions = ['select', 'radio', 'checkbox'].includes(fieldType);

  const addOption = useCallback(() => {
    setProp((props: Record<string, unknown>) => {
      const currentOptions =
        (props.options as Array<{
          id: string;
          label: string;
          value: string;
        }>) || [];
      const newOption = {
        id: `opt-${Date.now()}`,
        label: `Option ${currentOptions.length + 1}`,
        value: `option${currentOptions.length + 1}`,
      };
      props.options = [...currentOptions, newOption];
    });
  }, [setProp]);

  const removeOption = useCallback(
    (id: string) => {
      setProp((props: Record<string, unknown>) => {
        const currentOptions =
          (props.options as Array<{
            id: string;
            label: string;
            value: string;
          }>) || [];
        if (currentOptions.length <= 1) return;
        props.options = currentOptions.filter((opt) => opt.id !== id);
      });
    },
    [setProp],
  );

  const updateOption = useCallback(
    (id: string, field: 'label' | 'value', value: string) => {
      setProp((props: Record<string, unknown>) => {
        const currentOptions = [
          ...((props.options as Array<{
            id: string;
            label: string;
            value: string;
          }>) || []),
        ];
        const idx = currentOptions.findIndex((opt) => opt.id === id);
        if (idx !== -1) {
          currentOptions[idx] = { ...currentOptions[idx], [field]: value };
          props.options = currentOptions;
        }
      }, 300);
    },
    [setProp],
  );

  if (!showOptions) return null;

  return (
    <OptionsContainer>
      <div
        style={{
          fontSize: '10px',
          fontWeight: 600,
          color: '#64748b',
          textTransform: 'uppercase',
          marginBottom: 4,
        }}
      >
        Options
      </div>
      {(options as Array<{ id: string; label: string; value: string }>).map(
        (opt, idx) => (
          <OptionRow key={opt.id}>
            <DragHandle>
              <GripVertical />
            </DragHandle>
            <span style={{ fontSize: '10px', color: '#94a3b8', minWidth: 16 }}>
              {idx + 1}
            </span>
            <OptionInput
              value={opt.label}
              onChange={(e) => updateOption(opt.id, 'label', e.target.value)}
              placeholder="Label"
            />
            <OptionInput
              value={opt.value}
              onChange={(e) => updateOption(opt.id, 'value', e.target.value)}
              placeholder="Value"
              style={{ maxWidth: 80 }}
            />
            <DeleteBtn
              onClick={() => removeOption(opt.id)}
              disabled={(options as Array<unknown>).length <= 1}
            >
              <Trash2 />
            </DeleteBtn>
          </OptionRow>
        ),
      )}
      <AddOptionBtn onClick={addOption}>
        <Plus /> Add Option
      </AddOptionBtn>
    </OptionsContainer>
  );
};

export function FormFieldSettings() {
  return (
    <div>
      <ToolbarSection
        title="Field Settings"
        props={['fieldType', 'label', 'placeholder', 'required']}
      >
        <ToolbarItem full label="Field Type" propKey="fieldType" type="select">
          <option value="text">Text</option>
          <option value="email">Email</option>
          <option value="number">Number</option>
          <option value="tel">Phone</option>
          <option value="url">URL</option>
          <option value="password">Password</option>
          <option value="date">Date</option>
          <option value="textarea">Textarea</option>
          <option value="select">Dropdown</option>
          <option value="radio">Radio Buttons</option>
          <option value="checkbox">Checkboxes</option>
        </ToolbarItem>
        <ToolbarItem full label="Label" propKey="label" type="text" />
        <ToolbarItem
          full
          label="Placeholder"
          propKey="placeholder"
          type="text"
        />
        <ToolbarItem full label="Required" propKey="required" type="radio">
          <option value="true">Yes</option>
          <option value="false">No</option>
        </ToolbarItem>
        <OptionsEditor />
      </ToolbarSection>

      <ToolbarSection
        title="Label Styling"
        props={['labelColor', 'labelFontSize', 'labelFontWeight']}
      >
        <ToolbarItem
          full
          label="Label Color"
          propKey="labelColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Font Size"
          propKey="labelFontSize"
          type="slider"
          sliderOptions={{ min: 10, max: 24, step: 1 }}
        />
        <ToolbarItem
          full
          label="Font Weight"
          propKey="labelFontWeight"
          type="slider"
          sliderOptions={{ min: 300, max: 700, step: 100 }}
        />
      </ToolbarSection>

      <ToolbarSection
        title="Input Styling"
        props={['inputBackground', 'inputBorderColor', 'inputBorderRadius']}
      >
        <ToolbarItem
          full
          label="Background"
          propKey="inputBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Border Color"
          propKey="inputBorderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Focus Border"
          propKey="focusBorderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Hover Border"
          propKey="hoverBorderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Border Radius"
          propKey="inputBorderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 20, step: 1 }}
        />
        <ToolbarItem
          full
          label="Padding"
          propKey="inputPadding"
          type="slider"
          sliderOptions={{ min: 4, max: 24, step: 2 }}
        />
        <ToolbarItem
          full
          label="Font Size"
          propKey="inputFontSize"
          type="slider"
          sliderOptions={{ min: 10, max: 20, step: 1 }}
        />
        <ToolbarItem full label="Text Color" propKey="textColor" type="color" />
      </ToolbarSection>

      <ToolbarSection title="Spacing" props={['margin']}>
        <ToolbarItem full label="Margin" propKey="margin" type="text" />
        <ToolbarItem
          full
          label="Transition (ms)"
          propKey="transitionDuration"
          type="slider"
          sliderOptions={{ min: 0, max: 500, step: 50 }}
        />
      </ToolbarSection>
    </div>
  );
}
