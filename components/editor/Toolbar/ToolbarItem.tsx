import { useNode } from '@craftjs/core';
import { Grid, Slider, RadioGroup } from '@mui/material';
import * as React from 'react';
import { styled } from 'styled-components';

import { ToolbarDropdown } from './ToolbarDropdown';
import { ToolbarTextInput } from './ToolbarTextInput';

const ItemWrapper = styled(Grid)`
  padding: 0 16px !important;

  &:last-child {
    padding-bottom: 16px !important;
  }
`;

const Label = styled.h4`
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: #6b7280;
  margin: 0 0 6px 0;
  letter-spacing: 0.5px;
`;

const StyledSlider = styled(Slider)`
  color: #3880ff !important;

  .MuiSlider-track {
    height: 3px !important;
    background: linear-gradient(90deg, #3880ff 0%, #3880ff 100%) !important;
  }

  .MuiSlider-rail {
    height: 3px !important;
    background: #e5e7eb !important;
  }

  .MuiSlider-thumb {
    height: 14px !important;
    width: 14px !important;
    background: white !important;
    border: 2px solid #3880ff !important;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;

    &:hover {
      box-shadow: 0 2px 8px rgba(56, 128, 255, 0.3) !important;
    }
  }
`;

export type ToolbarItemProps = {
  prefix?: string;
  label?: string;
  full?: boolean;
  propKey: string;
  index?: number;
  children?: React.ReactNode;
  type: string;
  sliderOptions?: { min?: number; max?: number; step?: number };
  radioOptions?: Array<{ label: string; value: unknown }>;
  onChange?: (
    value: string | number | Record<'r' | 'g' | 'b' | 'a', number>,
  ) => string | number | Record<'r' | 'g' | 'b' | 'a', number>;
};
export const ToolbarItem = ({
  full = false,
  propKey,
  type,
  onChange,
  index,
  ...props
}: ToolbarItemProps): React.ReactElement => {
  const {
    actions: { setProp },
    propValue,
  } = useNode((node) => ({
    propValue: node.data.props[propKey],
  }));
  const value =
    Array.isArray(propValue) && index !== undefined
      ? propValue[index]
      : propValue;

  return (
    <ItemWrapper size={{ xs: full ? 12 : 6 }}>
      {['text', 'color', 'bg', 'number'].includes(type) ? (
        <>
          {props.label && <Label>{props.label}</Label>}
          <ToolbarTextInput
            {...props}
            type={type}
            value={value}
            onChange={(value) => {
              setProp((props: Record<string, unknown>) => {
                if (Array.isArray(propValue) && index !== undefined) {
                  const arr = props[propKey] as unknown[];
                  arr[index] = onChange ? onChange(value) : value;
                } else {
                  props[propKey] = onChange ? onChange(value) : value;
                }
              }, 500);
            }}
          />
        </>
      ) : type === 'slider' ? (
        <>
          {props.label && <Label>{props.label}</Label>}
          <StyledSlider
            value={parseFloat(value as string) || 0}
            min={props.sliderOptions?.min ?? 0}
            max={props.sliderOptions?.max ?? 100}
            step={props.sliderOptions?.step ?? 1}
            onChange={(event, sliderValue) => {
              event.preventDefault?.();
              setProp((props: Record<string, unknown>) => {
                if (Array.isArray(propValue) && index !== undefined) {
                  const arr = props[propKey] as unknown[];
                  arr[index] = onChange
                    ? onChange(sliderValue as number)
                    : sliderValue;
                } else {
                  props[propKey] = onChange
                    ? onChange(sliderValue as number)
                    : sliderValue;
                }
              }, 1000);
            }}
          />
        </>
      ) : type === 'radio' ? (
        <>
          {props.label && <Label>{props.label}</Label>}
          <RadioGroup
            value={String(value ?? '')}
            onChange={(e) => {
              const newValue = e.target.value;
              // Try to parse as boolean or number if radioOptions are provided
              let parsedValue: unknown = newValue;
              if (props.radioOptions) {
                const matchingOption = props.radioOptions.find(
                  (opt) => String(opt.value) === newValue,
                );
                if (matchingOption) {
                  parsedValue = matchingOption.value;
                }
              }
              setProp((nodeProps: Record<string, unknown>) => {
                nodeProps[propKey] = onChange
                  ? onChange(parsedValue as string)
                  : parsedValue;
              });
            }}
          >
            {props.radioOptions
              ? props.radioOptions.map((option) => (
                  <label
                    key={String(option.value)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 4,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="radio"
                      value={String(option.value)}
                      checked={String(value) === String(option.value)}
                      onChange={() => {}}
                      style={{ margin: 0 }}
                    />
                    <span style={{ fontSize: 13 }}>{option.label}</span>
                  </label>
                ))
              : props.children}
          </RadioGroup>
        </>
      ) : type === 'select' ? (
        <>
          {props.label && <Label>{props.label}</Label>}
          <ToolbarDropdown
            title={props.label || 'Select'}
            value={value || ''}
            onChange={(value) =>
              setProp(
                (props: Record<string, unknown>) =>
                  (props[propKey] = onChange ? onChange(value) : value),
              )
            }
            {...props}
          >
            {props.children}
          </ToolbarDropdown>
        </>
      ) : null}
    </ItemWrapper>
  );
};
