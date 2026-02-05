import { FormControlLabel, Radio } from '@mui/material';
import React from 'react';
import { styled } from 'styled-components';

const StyledFormControlLabel = styled(FormControlLabel)`
  margin: 0 !important;
  font-size: 12px;

  .MuiTypography-root {
    font-size: 12px;
    color: #374151;
  }
`;

// Inspired by blueprintjs
function StyledRadio(props: Record<string, unknown>) {
  return (
    <Radio
      disableRipple
      color="default"
      size="small"
      sx={{
        padding: '4px',
        '&.Mui-checked': {
          color: '#3880ff',
        },
      }}
      {...props}
    />
  );
}

type ToolbarRadioProps = {
  value: string | number;
  label: string;
};

export const ToolbarRadio = ({ value, label }: ToolbarRadioProps) => {
  return (
    <StyledFormControlLabel
      value={value}
      control={<StyledRadio />}
      label={label}
    />
  );
};
