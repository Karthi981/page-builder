'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ToolbarSection } from '../../editor/Toolbar/ToolbarSection';
import { Plus, Trash2 } from 'lucide-react';

type FieldType =
  | 'text'
  | 'email'
  | 'tel'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'number'
  | 'date'
  | 'url';

interface FormFieldOption {
  id: string;
  label: string;
  value: string;
}

interface FormField {
  id: string;
  label: string;
  fieldType: FieldType;
  placeholder: string;
  required: boolean;
  options: FormFieldOption[];
}

const fieldTypeLabels: Record<FieldType, string> = {
  text: 'Text',
  email: 'Email',
  tel: 'Phone',
  textarea: 'Textarea',
  select: 'Dropdown',
  radio: 'Radio',
  checkbox: 'Checkbox',
  number: 'Number',
  date: 'Date',
  url: 'URL',
};

function FieldEditor({
  field,
  onUpdate,
  onRemove,
  onMove,
  canMoveUp,
  canMoveDown,
  canDelete,
}: {
  field: FormField;
  onUpdate: (id: string, updates: Partial<FormField>) => void;
  onRemove: (id: string) => void;
  onMove: (id: string, direction: -1 | 1) => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  canDelete: boolean;
}) {
  const [expanded, setExpanded] = React.useState(false);
  const hasOptions = ['select', 'radio', 'checkbox'].includes(field.fieldType);

  const addOption = () => {
    const newOption: FormFieldOption = {
      id: `opt-${Date.now()}`,
      label: `Option ${field.options.length + 1}`,
      value: `option-${field.options.length + 1}`,
    };
    onUpdate(field.id, { options: [...field.options, newOption] });
  };

  const updateOption = (optId: string, updates: Partial<FormFieldOption>) => {
    const updatedOptions = field.options.map((opt) =>
      opt.id === optId ? { ...opt, ...updates } : opt,
    );
    onUpdate(field.id, { options: updatedOptions });
  };

  const removeOption = (optId: string) => {
    onUpdate(field.id, {
      options: field.options.filter((opt) => opt.id !== optId),
    });
  };

  return (
    <div
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: 6,
        marginBottom: 8,
        background: '#fafafa',
      }}
    >
      <div
        style={{
          padding: '10px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          cursor: 'pointer',
          borderBottom: expanded ? '1px solid #e5e7eb' : 'none',
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>
          {field.label}
        </span>
        <span style={{ fontSize: 11, color: '#6b7280' }}>
          {fieldTypeLabels[field.fieldType]}
        </span>
        <span>{expanded ? '▼' : '▶'}</span>
      </div>

      {expanded && (
        <div
          style={{
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div>
            <label
              style={{
                fontSize: 12,
                color: '#374151',
                display: 'block',
                marginBottom: 4,
              }}
            >
              Label
            </label>
            <input
              type="text"
              value={field.label}
              onChange={(e) => onUpdate(field.id, { label: e.target.value })}
              style={{
                width: '100%',
                padding: '6px 10px',
                border: '1px solid #d1d5db',
                borderRadius: 4,
                fontSize: 13,
              }}
            />
          </div>

          <div>
            <label
              style={{
                fontSize: 12,
                color: '#374151',
                display: 'block',
                marginBottom: 4,
              }}
            >
              Field Type
            </label>
            <select
              value={field.fieldType}
              onChange={(e) =>
                onUpdate(field.id, { fieldType: e.target.value as FieldType })
              }
              style={{
                width: '100%',
                padding: '6px 10px',
                border: '1px solid #d1d5db',
                borderRadius: 4,
                fontSize: 13,
              }}
            >
              {Object.entries(fieldTypeLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              style={{
                fontSize: 12,
                color: '#374151',
                display: 'block',
                marginBottom: 4,
              }}
            >
              Placeholder
            </label>
            <input
              type="text"
              value={field.placeholder}
              onChange={(e) =>
                onUpdate(field.id, { placeholder: e.target.value })
              }
              style={{
                width: '100%',
                padding: '6px 10px',
                border: '1px solid #d1d5db',
                borderRadius: 4,
                fontSize: 13,
              }}
            />
          </div>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 13,
            }}
          >
            <input
              type="checkbox"
              checked={field.required}
              onChange={(e) =>
                onUpdate(field.id, { required: e.target.checked })
              }
            />
            Required Field
          </label>

          {hasOptions && (
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <label style={{ fontSize: 12, color: '#374151' }}>
                  Options
                </label>
                <button
                  onClick={addOption}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '4px 8px',
                    fontSize: 11,
                    background: '#3B82F6',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 4,
                    cursor: 'pointer',
                  }}
                >
                  <Plus size={12} /> Add
                </button>
              </div>
              {field.options.map((opt) => (
                <div
                  key={opt.id}
                  style={{ display: 'flex', gap: 4, marginBottom: 6 }}
                >
                  <input
                    type="text"
                    value={opt.label}
                    placeholder="Label"
                    onChange={(e) =>
                      updateOption(opt.id, { label: e.target.value })
                    }
                    style={{
                      flex: 1,
                      padding: '4px 8px',
                      border: '1px solid #d1d5db',
                      borderRadius: 4,
                      fontSize: 12,
                    }}
                  />
                  <input
                    type="text"
                    value={opt.value}
                    placeholder="Value"
                    onChange={(e) =>
                      updateOption(opt.id, { value: e.target.value })
                    }
                    style={{
                      flex: 1,
                      padding: '4px 8px',
                      border: '1px solid #d1d5db',
                      borderRadius: 4,
                      fontSize: 12,
                    }}
                  />
                  <button
                    onClick={() => removeOption(opt.id)}
                    style={{
                      padding: '4px 6px',
                      background: 'rgba(239,68,68,0.1)',
                      border: 'none',
                      borderRadius: 4,
                      cursor: 'pointer',
                    }}
                  >
                    <Trash2 size={12} color="#EF4444" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
            <button
              onClick={() => onMove(field.id, -1)}
              disabled={!canMoveUp}
              style={{
                flex: 1,
                padding: '6px',
                fontSize: 11,
                background: '#f3f4f6',
                border: '1px solid #d1d5db',
                borderRadius: 4,
                cursor: canMoveUp ? 'pointer' : 'not-allowed',
                opacity: canMoveUp ? 1 : 0.5,
              }}
            >
              ↑ Move Up
            </button>
            <button
              onClick={() => onMove(field.id, 1)}
              disabled={!canMoveDown}
              style={{
                flex: 1,
                padding: '6px',
                fontSize: 11,
                background: '#f3f4f6',
                border: '1px solid #d1d5db',
                borderRadius: 4,
                cursor: canMoveDown ? 'pointer' : 'not-allowed',
                opacity: canMoveDown ? 1 : 0.5,
              }}
            >
              ↓ Move Down
            </button>
            <button
              onClick={() => onRemove(field.id)}
              disabled={!canDelete}
              style={{
                padding: '6px 10px',
                fontSize: 11,
                background: 'rgba(239,68,68,0.1)',
                color: '#EF4444',
                border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: 4,
                cursor: canDelete ? 'pointer' : 'not-allowed',
                opacity: canDelete ? 1 : 0.5,
              }}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function ContactSettings() {
  const {
    actions: { setProp },
    fields,
  } = useNode((node) => ({
    fields: (node.data.props.fields as FormField[]) || [],
  }));

  const updateField = (id: string, updates: Partial<FormField>) => {
    setProp((p: Record<string, unknown>) => {
      const currentFields = [...((p.fields as FormField[]) || [])];
      const idx = currentFields.findIndex((f) => f.id === id);
      if (idx !== -1) {
        currentFields[idx] = { ...currentFields[idx], ...updates };
        p.fields = currentFields;
      }
    });
  };

  const removeField = (id: string) => {
    setProp((p: Record<string, unknown>) => {
      const currentFields = (p.fields as FormField[]) || [];
      if (currentFields.length <= 1) return;
      p.fields = currentFields.filter((f) => f.id !== id);
    });
  };

  const moveField = (id: string, direction: -1 | 1) => {
    setProp((p: Record<string, unknown>) => {
      const currentFields = [...((p.fields as FormField[]) || [])];
      const idx = currentFields.findIndex((f) => f.id === id);
      const newIdx = idx + direction;
      if (newIdx < 0 || newIdx >= currentFields.length) return;
      const [movedField] = currentFields.splice(idx, 1);
      currentFields.splice(newIdx, 0, movedField);
      p.fields = currentFields;
    });
  };

  const addField = () => {
    setProp((p: Record<string, unknown>) => {
      const currentFields = [...((p.fields as FormField[]) || [])];
      const newField: FormField = {
        id: `field-${Date.now()}`,
        label: 'New Field',
        fieldType: 'text',
        placeholder: 'Enter value...',
        required: false,
        options: [],
      };
      currentFields.push(newField);
      p.fields = currentFields;
    });
  };

  return (
    <div>
      {/* Form Fields */}
      <ToolbarSection title="Form Fields" props={['fields']}>
        <div style={{ marginBottom: 10 }}>
          {fields.map((field, index) => (
            <FieldEditor
              key={field.id}
              field={field}
              onUpdate={updateField}
              onRemove={removeField}
              onMove={moveField}
              canMoveUp={index > 0}
              canMoveDown={index < fields.length - 1}
              canDelete={fields.length > 1}
            />
          ))}
        </div>
        <button
          onClick={addField}
          style={{
            width: '100%',
            padding: '8px 12px',
            fontSize: 13,
            background: '#3B82F6',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <Plus size={14} /> Add Field
        </button>
      </ToolbarSection>

      {/* Title & Subtitle */}
      <ToolbarSection
        title="Title & Subtitle"
        props={['title', 'subtitle', 'submitButtonText']}
      >
        <ToolbarItem full label="Title" propKey="title" type="text" />
        <ToolbarItem full label="Subtitle" propKey="subtitle" type="text" />
        <ToolbarItem
          full
          label="Submit Button Text"
          propKey="submitButtonText"
          type="text"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Title Typography"
        props={[
          'titleColor',
          'titleFontSize',
          'subtitleColor',
          'subtitleFontSize',
        ]}
      >
        <ToolbarItem
          full
          label="Title Color"
          propKey="titleColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Title Size"
          propKey="titleFontSize"
          type="slider"
          sliderOptions={{ min: 18, max: 48, step: 1 }}
        />
        <ToolbarItem
          full
          label="Subtitle Color"
          propKey="subtitleColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Subtitle Size"
          propKey="subtitleFontSize"
          type="slider"
          sliderOptions={{ min: 12, max: 24, step: 1 }}
        />
      </ToolbarSection>

      {/* Label Styling */}
      <ToolbarSection
        title="Label Style"
        props={['labelColor', 'labelFontSize']}
      >
        <ToolbarItem
          full
          label="Label Color"
          propKey="labelColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Label Size"
          propKey="labelFontSize"
          type="slider"
          sliderOptions={{ min: 10, max: 18, step: 1 }}
        />
      </ToolbarSection>

      {/* Input Styling */}
      <ToolbarSection
        title="Input Style"
        props={['inputBackground', 'inputBorderColor', 'inputTextColor']}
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
          label="Text Color"
          propKey="inputTextColor"
          type="color"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Input Appearance"
        props={['inputBorderRadius', 'inputPadding']}
      >
        <ToolbarItem
          full
          label="Border Radius"
          propKey="inputBorderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 16, step: 1 }}
        />
        <ToolbarItem full label="Padding" propKey="inputPadding" type="text" />
      </ToolbarSection>

      {/* Button Styling */}
      <ToolbarSection
        title="Button Style"
        props={['buttonBackground', 'buttonTextColor']}
      >
        <ToolbarItem
          full
          label="Background"
          propKey="buttonBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Text Color"
          propKey="buttonTextColor"
          type="color"
        />
      </ToolbarSection>

      <ToolbarSection
        title="Button Appearance"
        props={['buttonFontSize', 'buttonBorderRadius', 'buttonPadding']}
      >
        <ToolbarItem
          full
          label="Font Size"
          propKey="buttonFontSize"
          type="slider"
          sliderOptions={{ min: 12, max: 24, step: 1 }}
        />
        <ToolbarItem
          full
          label="Border Radius"
          propKey="buttonBorderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 24, step: 1 }}
        />
        <ToolbarItem full label="Padding" propKey="buttonPadding" type="text" />
      </ToolbarSection>

      {/* Hover Effects */}
      <ToolbarSection
        title="Hover Effects"
        props={[
          'hoverButtonBackground',
          'hoverInputBorderColor',
          'transitionDuration',
        ]}
      >
        <ToolbarItem
          full
          label="Button Hover"
          propKey="hoverButtonBackground"
          type="color"
        />
        <ToolbarItem
          full
          label="Input Focus Border"
          propKey="hoverInputBorderColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Transition (ms)"
          propKey="transitionDuration"
          type="slider"
          sliderOptions={{ min: 100, max: 500, step: 50 }}
        />
      </ToolbarSection>

      {/* Container */}
      <ToolbarSection
        title="Container"
        props={['backgroundColor', 'borderRadius']}
      >
        <ToolbarItem
          full
          label="Background"
          propKey="backgroundColor"
          type="color"
        />
        <ToolbarItem
          full
          label="Border Radius"
          propKey="borderRadius"
          type="slider"
          sliderOptions={{ min: 0, max: 24, step: 1 }}
        />
      </ToolbarSection>

      {/* Spacing */}
      <ToolbarSection title="Spacing" props={['padding', 'margin']}>
        <ToolbarItem full label="Padding" propKey="padding" type="text" />
        <ToolbarItem full label="Margin" propKey="margin" type="text" />
      </ToolbarSection>
    </div>
  );
}
