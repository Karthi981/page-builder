'use client';

import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React from 'react';
import ContentEditable from 'react-contenteditable';
import { FormFieldSettings } from './FormFieldSettings';

export interface FormFieldOption {
  id: string;
  label: string;
  value: string;
}

export interface FormFieldProps {
  fieldType:
    | 'text'
    | 'email'
    | 'textarea'
    | 'select'
    | 'radio'
    | 'checkbox'
    | 'number'
    | 'tel'
    | 'date'
    | 'password'
    | 'url';
  label: string;
  placeholder: string;
  required: boolean;
  options: FormFieldOption[];
  // Styling
  labelColor: { r: number; g: number; b: number; a: number };
  labelFontSize: number;
  labelFontWeight: number;
  inputBackground: { r: number; g: number; b: number; a: number };
  inputBorderColor: { r: number; g: number; b: number; a: number };
  inputBorderRadius: number;
  inputPadding: number;
  inputFontSize: number;
  textColor: { r: number; g: number; b: number; a: number };
  focusBorderColor: { r: number; g: number; b: number; a: number };
  margin: string;
  // Hover
  hoverBorderColor: { r: number; g: number; b: number; a: number };
  transitionDuration: number;
}

const defaultProps: FormFieldProps = {
  fieldType: 'text',
  label: 'Field Label',
  placeholder: 'Enter value...',
  required: false,
  options: [
    { id: 'opt-1', label: 'Option 1', value: 'option1' },
    { id: 'opt-2', label: 'Option 2', value: 'option2' },
    { id: 'opt-3', label: 'Option 3', value: 'option3' },
  ],
  labelColor: { r: 55, g: 65, b: 81, a: 1 },
  labelFontSize: 14,
  labelFontWeight: 500,
  inputBackground: { r: 255, g: 255, b: 255, a: 1 },
  inputBorderColor: { r: 209, g: 213, b: 219, a: 1 },
  inputBorderRadius: 6,
  inputPadding: 12,
  inputFontSize: 14,
  textColor: { r: 17, g: 24, b: 39, a: 1 },
  focusBorderColor: { r: 59, g: 130, b: 246, a: 1 },
  margin: '0 0 16px 0',
  hoverBorderColor: { r: 156, g: 163, b: 175, a: 1 },
  transitionDuration: 200,
};

const rgba = (c?: { r: number; g: number; b: number; a: number }) =>
  c ? `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` : undefined;

export const FormField: UserComponent<Partial<FormFieldProps>> = (props) => {
  const {
    connectors: { connect },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const {
    fieldType,
    label,
    placeholder,
    required,
    options,
    labelColor,
    labelFontSize,
    labelFontWeight,
    inputBackground,
    inputBorderColor,
    inputBorderRadius,
    inputPadding,
    inputFontSize,
    textColor,
    focusBorderColor,
    margin,
    hoverBorderColor,
    transitionDuration,
  } = { ...defaultProps, ...props };

  const containerStyle: React.CSSProperties = {
    margin,
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    color: rgba(labelColor),
    fontSize: labelFontSize,
    fontWeight: labelFontWeight,
    marginBottom: 6,
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: inputPadding,
    background: rgba(inputBackground),
    border: `1px solid ${rgba(inputBorderColor)}`,
    borderRadius: inputBorderRadius,
    fontSize: inputFontSize,
    color: rgba(textColor),
    transition: `all ${transitionDuration}ms ease`,
    outline: 'none',
    boxSizing: 'border-box',
  };

  const checkboxRadioContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  };

  const checkboxRadioLabelStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: inputFontSize,
    color: rgba(textColor),
    cursor: 'pointer',
  };

  const renderField = () => {
    switch (fieldType) {
      case 'textarea':
        return (
          <textarea
            placeholder={placeholder}
            required={required}
            style={{ ...inputStyle, minHeight: 100, resize: 'vertical' }}
            onFocus={(e) => {
              e.target.style.borderColor = rgba(focusBorderColor) || '#3b82f6';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = rgba(inputBorderColor) || '#d1d5db';
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor =
                rgba(hoverBorderColor) || '#9ca3af';
            }}
            onMouseLeave={(e) => {
              if (document.activeElement !== e.currentTarget) {
                e.currentTarget.style.borderColor =
                  rgba(inputBorderColor) || '#d1d5db';
              }
            }}
          />
        );

      case 'select':
        return (
          <select
            required={required}
            style={{ ...inputStyle, cursor: 'pointer' }}
            onFocus={(e) => {
              e.target.style.borderColor = rgba(focusBorderColor) || '#3b82f6';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = rgba(inputBorderColor) || '#d1d5db';
            }}
          >
            <option value="">{placeholder || 'Select an option...'}</option>
            {options.map((opt) => (
              <option key={opt.id} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      case 'radio':
        return (
          <div style={checkboxRadioContainerStyle}>
            {options.map((opt) => (
              <label key={opt.id} style={checkboxRadioLabelStyle}>
                <input
                  type="radio"
                  name={label.replace(/\s+/g, '-').toLowerCase()}
                  value={opt.value}
                  required={required}
                  style={{ width: 16, height: 16, cursor: 'pointer' }}
                />
                {opt.label}
              </label>
            ))}
          </div>
        );

      case 'checkbox':
        return (
          <div style={checkboxRadioContainerStyle}>
            {options.map((opt) => (
              <label key={opt.id} style={checkboxRadioLabelStyle}>
                <input
                  type="checkbox"
                  name={`${label.replace(/\s+/g, '-').toLowerCase()}[]`}
                  value={opt.value}
                  style={{ width: 16, height: 16, cursor: 'pointer' }}
                />
                {opt.label}
              </label>
            ))}
          </div>
        );

      default:
        return (
          <input
            type={fieldType}
            placeholder={placeholder}
            required={required}
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = rgba(focusBorderColor) || '#3b82f6';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = rgba(inputBorderColor) || '#d1d5db';
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor =
                rgba(hoverBorderColor) || '#9ca3af';
            }}
            onMouseLeave={(e) => {
              if (document.activeElement !== e.currentTarget) {
                e.currentTarget.style.borderColor =
                  rgba(inputBorderColor) || '#d1d5db';
              }
            }}
          />
        );
    }
  };

  return (
    <div
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      style={containerStyle}
    >
      <label style={labelStyle}>
        <ContentEditable
          html={label}
          disabled={!enabled}
          tagName="span"
          onChange={(e) => {
            setProp((prop: Record<string, unknown>) => {
              prop.label = e.target.value;
            }, 300);
          }}
        />
        {required && <span style={{ color: '#ef4444', marginLeft: 4 }}>*</span>}
      </label>
      {renderField()}
    </div>
  );
};

FormField.craft = {
  displayName: 'Form Field',
  props: defaultProps,
  related: {
    toolbar: FormFieldSettings,
  },
};
