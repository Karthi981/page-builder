import React from 'react';
import styled from 'styled-components';
import Slider from '@mui/material/Slider';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: #374151;
  text-transform: uppercase;
`;

const ControlRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const SliderWrapper = styled.div`
  flex: 1;
  padding: 0 4px;
`;

const NumberInput = styled.input`
  width: 60px;
  padding: 6px 8px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 13px;
  background: #fafafa;
  text-align: center;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    background: white;
  }

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`;

const PercentLabel = styled.span`
  font-size: 12px;
  color: #666;
  min-width: 20px;
`;

const PreviewBox = styled.div<{ $opacity: number }>`
  width: 100%;
  height: 40px;
  border-radius: 6px;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  opacity: ${(props) => props.$opacity / 100};
  transition: opacity 0.2s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-conic-gradient(#ccc 0% 25%, transparent 0% 50%) 50% /
      10px 10px;
    z-index: -1;
  }
`;

const PreviewWrapper = styled.div`
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  background: repeating-conic-gradient(#e5e5e5 0% 25%, white 0% 50%) 50% / 10px
    10px;
`;

interface OpacityControlProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  showPreview?: boolean;
}

export const OpacityControl: React.FC<OpacityControlProps> = ({
  value,
  onChange,
  label = 'Opacity',
  showPreview = true,
}) => {
  const handleSliderChange = (_: Event, newValue: number | number[]) => {
    onChange(newValue as number);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value) || 0;
    onChange(Math.max(0, Math.min(100, newValue)));
  };

  return (
    <Container>
      {label && <Label>{label}</Label>}

      <ControlRow>
        <SliderWrapper>
          <Slider
            value={value}
            onChange={handleSliderChange}
            min={0}
            max={100}
            step={1}
            size="small"
            sx={{
              color: '#3b82f6',
              '& .MuiSlider-thumb': {
                width: 14,
                height: 14,
                backgroundColor: '#fff',
                border: '2px solid currentColor',
                '&:hover, &.Mui-focusVisible': {
                  boxShadow: '0 0 0 8px rgba(59, 130, 246, 0.16)',
                },
              },
              '& .MuiSlider-track': {
                height: 4,
              },
              '& .MuiSlider-rail': {
                height: 4,
                opacity: 0.3,
              },
            }}
          />
        </SliderWrapper>
        <NumberInput
          type="number"
          value={value}
          onChange={handleInputChange}
          min={0}
          max={100}
        />
        <PercentLabel>%</PercentLabel>
      </ControlRow>

      {showPreview && (
        <PreviewWrapper>
          <PreviewBox $opacity={value} />
        </PreviewWrapper>
      )}
    </Container>
  );
};

export default OpacityControl;
