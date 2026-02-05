import { TextField, InputAdornment } from '@mui/material';
import * as React from 'react';
import { useState } from 'react';
import { ChromePicker, type ColorResult, type RGBColor } from 'react-color';
import { styled } from 'styled-components';

const StyledTextField = styled(TextField)`
  width: 100%;

  .MuiOutlinedInput-root {
    background: #fff;
    border-radius: 6px;
    font-size: 12px;

    &:hover fieldset {
      border-color: #d1d5db;
    }

    &.Mui-focused fieldset {
      border-color: #3880ff !important;
      border-width: 2px;
    }
  }

  .MuiInputLabel-root {
    font-size: 12px;
    color: #6b7280;

    &.Mui-focused {
      color: #3880ff;
    }
  }

  .MuiOutlinedInput-input {
    padding: 8px 12px;
    font-size: 12px;

    &::placeholder {
      color: #9ca3af;
      opacity: 1;
    }
  }
`;

export type ToolbarTextInputProps = {
  prefix?: string;
  label?: string;
  type: string;
  onChange?: (value: string | Record<'r' | 'g' | 'b' | 'a', number>) => void;
  value?: string | Record<'r' | 'g' | 'b' | 'a', number>;
};
export const ToolbarTextInput = ({
  onChange,
  value,
  label,
  type,
  ...props
}: ToolbarTextInputProps) => {
  const [internalValue, setInternalValue] = useState<string>('');
  const [active, setActive] = useState(false);

  const commitTimer = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (type === 'color' || type === 'bg') {
      const asRecord = value as Partial<RGBColor> | undefined;
      setInternalValue(
        asRecord
          ? `rgba(${Number(asRecord.r ?? 0)},${Number(asRecord.g ?? 0)},${Number(asRecord.b ?? 0)},${
              typeof asRecord.a === 'number' ? asRecord.a : 1
            })`
          : 'rgba(0,0,0,1)',
      );
      return;
    }
    setInternalValue(value === undefined ? '' : String(value));
  }, [value, type]);

  React.useEffect(() => {
    if (!onChange) return;
    if (type === 'color' || type === 'bg') return;
    if (commitTimer.current) {
      window.clearTimeout(commitTimer.current);
    }
    commitTimer.current = window.setTimeout(() => {
      onChange(internalValue);
    }, 300);

    return () => {
      if (commitTimer.current) {
        window.clearTimeout(commitTimer.current);
      }
    };
  }, [internalValue, onChange, type]);

  return (
    <div
      style={{ width: '100%', position: 'relative' }}
      onClick={() => {
        setActive(true);
      }}
    >
      {(type === 'color' || type === 'bg') && active ? (
        <div
          className="absolute"
          style={{
            zIndex: 99999,
            top: 'calc(100% + 10px)',
            left: '-5%',
          }}
        >
          <div
            className="fixed top-0 left-0 w-full h-full cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setActive(false);
            }}
          ></div>
          <ChromePicker
            color={(() => {
              const v =
                value && typeof value === 'object'
                  ? (value as Partial<RGBColor>)
                  : undefined;
              return {
                r: Number(v?.r ?? 0),
                g: Number(v?.g ?? 0),
                b: Number(v?.b ?? 0),
                a: typeof v?.a === 'number' ? v.a : 1,
              } satisfies RGBColor;
            })()}
            onChange={(color: ColorResult) => {
              const rgb = color.rgb;
              onChange?.({
                r: rgb.r,
                g: rgb.g,
                b: rgb.b,
                a: typeof rgb.a === 'number' ? rgb.a : 1,
              });
            }}
          />
        </div>
      ) : null}
      <StyledTextField
        label={label}
        size="small"
        value={internalValue || ''}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            onChange?.((e.target as HTMLInputElement).value);
          }
        }}
        onChange={(e) => {
          setInternalValue(e.target.value);
        }}
        onBlur={() => {
          if (type === 'color' || type === 'bg') return;
          onChange?.(internalValue);
        }}
        variant="outlined"
        InputProps={{
          startAdornment: ['color', 'bg'].includes(type) ? (
            <InputAdornment position="start">
              <div
                className="w-3 h-3 rounded"
                style={{
                  background: internalValue as string,
                  border: '1px solid #d1d5db',
                }}
              />
            </InputAdornment>
          ) : null,
        }}
        {...props}
      />
    </div>
  );
};
