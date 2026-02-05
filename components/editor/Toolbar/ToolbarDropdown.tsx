import { FormControl, InputLabel, Select } from '@mui/material';
import React, { ReactNode } from 'react';
import { styled } from 'styled-components';

const StyledFormControl = styled(FormControl)`
  width: 100%;

  .MuiOutlinedInput-root {
    font-size: 12px;
    background: #fff;
    border-radius: 6px;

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

  .MuiSelect-select {
    padding: 8px 12px !important;
    font-size: 12px;
  }
`;

type ToolbarDropdownProps = {
  title: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
};

export const ToolbarDropdown = ({
  title,
  value,
  onChange,
  children,
}: ToolbarDropdownProps) => {
  return (
    <StyledFormControl size="small">
      <InputLabel>{title}</InputLabel>
      <Select native value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </Select>
    </StyledFormControl>
  );
};
