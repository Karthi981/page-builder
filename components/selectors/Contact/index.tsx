'use client';

import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React, { useState, useCallback } from 'react';
import ContentEditable from 'react-contenteditable';
import { ContactSettings } from './ContactSettings';
import { Plus, Trash2, ChevronUp, ChevronDown } from 'lucide-react';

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

interface ContactProps {
  title: string;
  subtitle: string;
  fields: FormField[];
  submitButtonText: string;
  // Container styling
  backgroundColor: { r: number; g: number; b: number; a: number };
  padding: string;
  margin: string;
  borderRadius: number;
  // Title styling
  titleColor: { r: number; g: number; b: number; a: number };
  titleFontSize: number;
  subtitleColor: { r: number; g: number; b: number; a: number };
  subtitleFontSize: number;
  // Label styling
  labelColor: { r: number; g: number; b: number; a: number };
  labelFontSize: number;
  // Input styling
  inputBackground: { r: number; g: number; b: number; a: number };
  inputBorderColor: { r: number; g: number; b: number; a: number };
  inputBorderRadius: number;
  inputPadding: string;
  inputTextColor: { r: number; g: number; b: number; a: number };
  // Button styling
  buttonBackground: { r: number; g: number; b: number; a: number };
  buttonTextColor: { r: number; g: number; b: number; a: number };
  buttonPadding: string;
  buttonBorderRadius: number;
  buttonFontSize: number;
  // Hover states
  hoverButtonBackground: { r: number; g: number; b: number; a: number };
  hoverInputBorderColor: { r: number; g: number; b: number; a: number };
  transitionDuration: number;
}

const defaultProps: ContactProps = {
  title: 'Contact Us',
  subtitle: 'Get in touch with our team',
  fields: [
    {
      id: 'field-1',
      label: 'Name',
      fieldType: 'text',
      placeholder: 'Your name',
      required: true,
      options: [],
    },
    {
      id: 'field-2',
      label: 'Email',
      fieldType: 'email',
      placeholder: 'Your email',
      required: true,
      options: [],
    },
    {
      id: 'field-3',
      label: 'Subject',
      fieldType: 'text',
      placeholder: 'Message subject',
      required: false,
      options: [],
    },
    {
      id: 'field-4',
      label: 'Message',
      fieldType: 'textarea',
      placeholder: 'Your message here...',
      required: true,
      options: [],
    },
  ],
  submitButtonText: 'Send Message',
  backgroundColor: { r: 255, g: 255, b: 255, a: 1 },
  padding: '48px',
  margin: '0 0 32px 0',
  borderRadius: 8,
  titleColor: { r: 17, g: 24, b: 39, a: 1 },
  titleFontSize: 28,
  subtitleColor: { r: 107, g: 114, b: 128, a: 1 },
  subtitleFontSize: 16,
  labelColor: { r: 55, g: 65, b: 81, a: 1 },
  labelFontSize: 14,
  inputBackground: { r: 255, g: 255, b: 255, a: 1 },
  inputBorderColor: { r: 209, g: 213, b: 219, a: 1 },
  inputBorderRadius: 6,
  inputPadding: '12px 16px',
  inputTextColor: { r: 31, g: 41, b: 55, a: 1 },
  buttonBackground: { r: 59, g: 130, b: 246, a: 1 },
  buttonTextColor: { r: 255, g: 255, b: 255, a: 1 },
  buttonPadding: '14px 28px',
  buttonBorderRadius: 6,
  buttonFontSize: 16,
  hoverButtonBackground: { r: 37, g: 99, b: 235, a: 1 },
  hoverInputBorderColor: { r: 59, g: 130, b: 246, a: 1 },
  transitionDuration: 200,
};

const rgba = (c?: { r: number; g: number; b: number; a: number }) =>
  c ? `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` : undefined;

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

export const Contact: UserComponent<Partial<ContactProps>> = (props) => {
  const {
    connectors: { connect, drag },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const {
    title,
    subtitle,
    fields,
    submitButtonText,
    backgroundColor,
    padding,
    margin,
    borderRadius,
    titleColor,
    titleFontSize,
    subtitleColor,
    subtitleFontSize,
    labelColor,
    labelFontSize,
    inputBackground,
    inputBorderColor,
    inputBorderRadius,
    inputPadding,
    inputTextColor,
    buttonBackground,
    buttonTextColor,
    buttonPadding,
    buttonBorderRadius,
    buttonFontSize,
    hoverButtonBackground,
    hoverInputBorderColor,
    transitionDuration,
  } = { ...defaultProps, ...props };

  const [hoveredField, setHoveredField] = useState<string | null>(null);
  const [buttonHovered, setButtonHovered] = useState(false);

  const addField = useCallback(
    (afterId: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentFields = [...((p.fields as FormField[]) || [])];
        const idx = currentFields.findIndex((f) => f.id === afterId);
        const newField: FormField = {
          id: `field-${Date.now()}`,
          label: 'New Field',
          fieldType: 'text',
          placeholder: 'Enter value...',
          required: false,
          options: [],
        };
        currentFields.splice(idx + 1, 0, newField);
        p.fields = currentFields;
      });
    },
    [setProp],
  );

  const removeField = useCallback(
    (id: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentFields = (p.fields as FormField[]) || [];
        if (currentFields.length <= 1) return;
        p.fields = currentFields.filter((f) => f.id !== id);
      });
    },
    [setProp],
  );

  const moveField = useCallback(
    (id: string, direction: -1 | 1) => {
      setProp((p: Record<string, unknown>) => {
        const currentFields = [...((p.fields as FormField[]) || [])];
        const idx = currentFields.findIndex((f) => f.id === id);
        const newIdx = idx + direction;
        if (newIdx < 0 || newIdx >= currentFields.length) return;
        const [movedField] = currentFields.splice(idx, 1);
        currentFields.splice(newIdx, 0, movedField);
        p.fields = currentFields;
      });
    },
    [setProp],
  );

  const updateField = useCallback(
    <K extends keyof FormField>(id: string, key: K, value: FormField[K]) => {
      setProp((p: Record<string, unknown>) => {
        const currentFields = [...((p.fields as FormField[]) || [])];
        const idx = currentFields.findIndex((f) => f.id === id);
        if (idx !== -1) {
          currentFields[idx] = { ...currentFields[idx], [key]: value };
          p.fields = currentFields;
        }
      }, 300);
    },
    [setProp],
  );

  const controlBtnStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 22,
    height: 22,
    border: 'none',
    borderRadius: 4,
    background: 'rgba(0,0,0,0.06)',
    color: '#666',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    padding: 0,
  };

  const inputStyle = (fieldId: string): React.CSSProperties => ({
    width: '100%',
    padding: inputPadding,
    background: rgba(inputBackground),
    border: `1px solid ${hoveredField === fieldId ? rgba(hoverInputBorderColor) : rgba(inputBorderColor)}`,
    borderRadius: inputBorderRadius,
    fontSize: 14,
    color: rgba(inputTextColor),
    transition: `border-color ${transitionDuration}ms ease`,
    outline: 'none',
  });

  const renderField = (field: FormField) => {
    switch (field.fieldType) {
      case 'textarea':
        return (
          <textarea
            placeholder={field.placeholder}
            style={{
              ...inputStyle(field.id),
              minHeight: 120,
              resize: 'vertical',
            }}
            onFocus={() => setHoveredField(field.id)}
            onBlur={() => setHoveredField(null)}
          />
        );
      case 'select':
        return (
          <select style={inputStyle(field.id)}>
            <option value="">{field.placeholder || 'Select...'}</option>
            {field.options.map((opt) => (
              <option key={opt.id} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      case 'radio':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {field.options.length === 0 && (
              <span style={{ color: '#999', fontSize: 12 }}>
                Add options in settings
              </span>
            )}
            {field.options.map((opt) => (
              <label
                key={opt.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  cursor: 'pointer',
                }}
              >
                <input type="radio" name={field.id} value={opt.value} />
                <span style={{ color: rgba(inputTextColor) }}>{opt.label}</span>
              </label>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {field.options.length === 0 && (
              <span style={{ color: '#999', fontSize: 12 }}>
                Add options in settings
              </span>
            )}
            {field.options.map((opt) => (
              <label
                key={opt.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  cursor: 'pointer',
                }}
              >
                <input type="checkbox" name={field.id} value={opt.value} />
                <span style={{ color: rgba(inputTextColor) }}>{opt.label}</span>
              </label>
            ))}
          </div>
        );
      default:
        return (
          <input
            type={field.fieldType}
            placeholder={field.placeholder}
            style={inputStyle(field.id)}
            onFocus={() => setHoveredField(field.id)}
            onBlur={() => setHoveredField(null)}
          />
        );
    }
  };

  return (
    <div
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      style={{
        background: rgba(backgroundColor),
        padding,
        margin,
        borderRadius,
        maxWidth: 600,
      }}
    >
      <ContentEditable
        html={title}
        disabled={!enabled}
        tagName="h2"
        onChange={(e) =>
          setProp((p: Record<string, unknown>) => {
            p.title = e.target.value;
          }, 300)
        }
        style={{
          fontSize: titleFontSize,
          fontWeight: 700,
          marginBottom: 8,
          color: rgba(titleColor),
        }}
      />
      <ContentEditable
        html={subtitle}
        disabled={!enabled}
        tagName="p"
        onChange={(e) =>
          setProp((p: Record<string, unknown>) => {
            p.subtitle = e.target.value;
          }, 300)
        }
        style={{
          fontSize: subtitleFontSize,
          color: rgba(subtitleColor),
          marginBottom: 32,
        }}
      />

      <form onSubmit={(e) => e.preventDefault()}>
        {fields.map((field, idx) => (
          <div
            key={field.id}
            style={{ marginBottom: 20, position: 'relative' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: 8,
                gap: 8,
              }}
            >
              <ContentEditable
                html={field.label}
                disabled={!enabled}
                tagName="label"
                onChange={(e) => updateField(field.id, 'label', e.target.value)}
                style={{
                  fontSize: labelFontSize,
                  fontWeight: 500,
                  color: rgba(labelColor),
                  flex: 1,
                }}
              />
              {field.required && <span style={{ color: '#EF4444' }}>*</span>}

              {enabled && (
                <div style={{ display: 'flex', gap: 4 }}>
                  <select
                    value={field.fieldType}
                    onChange={(e) =>
                      updateField(
                        field.id,
                        'fieldType',
                        e.target.value as FieldType,
                      )
                    }
                    style={{
                      padding: '4px 8px',
                      fontSize: 11,
                      borderRadius: 4,
                      border: '1px solid #ddd',
                      background: '#fff',
                    }}
                  >
                    {Object.entries(fieldTypeLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <button
                    style={controlBtnStyle}
                    onClick={() => moveField(field.id, -1)}
                    disabled={idx === 0}
                    title="Move up"
                    type="button"
                  >
                    <ChevronUp size={12} />
                  </button>
                  <button
                    style={controlBtnStyle}
                    onClick={() => moveField(field.id, 1)}
                    disabled={idx === fields.length - 1}
                    title="Move down"
                    type="button"
                  >
                    <ChevronDown size={12} />
                  </button>
                  <button
                    style={controlBtnStyle}
                    onClick={() => addField(field.id)}
                    title="Add field"
                    type="button"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    style={{
                      ...controlBtnStyle,
                      background: 'rgba(239,68,68,0.1)',
                    }}
                    onClick={() => removeField(field.id)}
                    disabled={fields.length <= 1}
                    title="Delete"
                    type="button"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
            </div>

            {renderField(field)}
          </div>
        ))}

        <button
          type="submit"
          onMouseEnter={() => setButtonHovered(true)}
          onMouseLeave={() => setButtonHovered(false)}
          style={{
            width: '100%',
            padding: buttonPadding,
            background: buttonHovered
              ? rgba(hoverButtonBackground)
              : rgba(buttonBackground),
            color: rgba(buttonTextColor),
            border: 'none',
            borderRadius: buttonBorderRadius,
            fontSize: buttonFontSize,
            fontWeight: 600,
            cursor: 'pointer',
            transition: `all ${transitionDuration}ms ease`,
          }}
        >
          <ContentEditable
            html={submitButtonText}
            disabled={!enabled}
            tagName="span"
            onChange={(e) =>
              setProp((p: Record<string, unknown>) => {
                p.submitButtonText = e.target.value;
              }, 300)
            }
          />
        </button>
      </form>
    </div>
  );
};

Contact.craft = {
  displayName: 'Contact Form',
  props: defaultProps,
  related: {
    toolbar: ContactSettings,
  },
};
