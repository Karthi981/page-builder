'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';

const Container = styled.div`
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
`;

const Label = styled.div`
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: #64748b;
  margin-bottom: 8px;
`;

const PresetsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-bottom: 12px;
`;

const PresetButton = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 4px;
  border: 1px solid ${({ $active }) => ($active ? '#3b82f6' : '#e2e8f0')};
  border-radius: 4px;
  background: ${({ $active }) => ($active ? '#eff6ff' : 'white')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#64748b')};
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
    background: #f8fafc;
  }
`;

const SliderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const SliderTrack = styled.div`
  flex: 1;
  position: relative;
  height: 6px;
  background: #e2e8f0;
  border-radius: 3px;
`;

const SliderFill = styled.div<{ $width: number }>`
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: ${({ $width }) => $width}%;
  background: linear-gradient(90deg, #3b82f6 0%, #60a5fa 100%);
  border-radius: 3px;
  transition: width 0.15s ease;
`;

const SliderInput = styled.input`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  opacity: 0;
  cursor: pointer;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
  }
`;

const SliderThumb = styled.div<{ $position: number }>`
  position: absolute;
  top: 50%;
  left: ${({ $position }) => $position}%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
  background: white;
  border: 2px solid #3b82f6;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  pointer-events: none;
  transition: left 0.15s ease;
`;

const ValueInput = styled.input`
  width: 56px;
  height: 32px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  text-align: center;
  font-size: 12px;
  font-weight: 500;
  background: white;
  color: #374151;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

const UnitLabel = styled.span`
  font-size: 11px;
  color: #64748b;
  margin-left: -4px;
`;

interface ColumnWidthControlProps {
  propKey?: string;
  min?: number;
  max?: number;
}

const PRESETS = [
  { label: '25%', value: 25 },
  { label: '33%', value: 33.33 },
  { label: '50%', value: 50 },
  { label: '66%', value: 66.67 },
  { label: '75%', value: 75 },
  { label: '100%', value: 100 },
  { label: 'Auto', value: 0 },
];

export const ColumnWidthControl: React.FC<ColumnWidthControlProps> = ({
  propKey = 'width',
  min = 0,
  max = 100,
}) => {
  const {
    actions: { setProp },
    width,
  } = useNode((node) => ({
    width: node.data.props[propKey] || '100%',
  }));

  // Parse width value
  const parseWidth = (value: string | number): number => {
    if (typeof value === 'number') return value;
    const numValue = parseFloat(value);
    return isNaN(numValue) ? 100 : numValue;
  };

  const currentWidth = parseWidth(width);
  const isAuto = width === 'auto' || currentWidth === 0;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setProp((props: Record<string, unknown>) => {
      props[propKey] = `${value}%`;
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setProp((props: Record<string, unknown>) => {
      props[propKey] = `${value}%`;
    });
  };

  const handlePresetClick = (value: number) => {
    setProp((props: Record<string, unknown>) => {
      props[propKey] = value === 0 ? 'auto' : `${value}%`;
    });
  };

  return (
    <Container>
      <Label>Column Width</Label>

      <PresetsGrid>
        {PRESETS.map(({ label, value }) => (
          <PresetButton
            key={label}
            $active={
              (value === 0 && isAuto) ||
              (value !== 0 && Math.abs(currentWidth - value) < 1)
            }
            onClick={() => handlePresetClick(value)}
          >
            {label}
          </PresetButton>
        ))}
      </PresetsGrid>

      <SliderContainer>
        <SliderTrack>
          <SliderFill $width={isAuto ? 0 : currentWidth} />
          <SliderThumb $position={isAuto ? 0 : currentWidth} />
          <SliderInput
            type="range"
            min={min}
            max={max}
            step={0.1}
            value={isAuto ? 0 : currentWidth}
            onChange={handleSliderChange}
          />
        </SliderTrack>
        <ValueInput
          type="text"
          value={isAuto ? 'auto' : Math.round(currentWidth)}
          onChange={handleInputChange}
        />
        {!isAuto && <UnitLabel>%</UnitLabel>}
      </SliderContainer>
    </Container>
  );
};

// Structure Presets Control for Sections
const StructureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;

const StructurePreview = styled.button<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 8px;
  border: 1px solid ${({ $active }) => ($active ? '#3b82f6' : '#e2e8f0')};
  border-radius: 6px;
  background: ${({ $active }) => ($active ? '#eff6ff' : 'white')};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
  }
`;

const StructureColumns = styled.div`
  display: flex;
  gap: 2px;
  height: 24px;
  width: 100%;
  padding: 0 4px;
`;

const StructureColumn = styled.div<{ $width: number; $active: boolean }>`
  flex: ${({ $width }) => $width};
  height: 100%;
  background: ${({ $active }) => ($active ? '#3b82f6' : '#cbd5e1')};
  border-radius: 2px;
`;

const StructureLabel = styled.span<{ $active: boolean }>`
  font-size: 9px;
  font-weight: 500;
  color: ${({ $active }) => ($active ? '#3b82f6' : '#64748b')};
`;

interface StructurePresetControlProps {
  propKey?: string;
  onChange?: (structure: string) => void;
}

const STRUCTURE_PRESETS = [
  { id: '100', label: '1 Column', columns: [100] },
  { id: '50-50', label: '2 Equal', columns: [50, 50] },
  { id: '33-67', label: '1/3 + 2/3', columns: [33, 67] },
  { id: '67-33', label: '2/3 + 1/3', columns: [67, 33] },
  { id: '33-33-33', label: '3 Equal', columns: [33, 33, 33] },
  { id: '25-50-25', label: '1/4 1/2 1/4', columns: [25, 50, 25] },
  { id: '25-25-25-25', label: '4 Equal', columns: [25, 25, 25, 25] },
  { id: '20-60-20', label: '1/5 3/5 1/5', columns: [20, 60, 20] },
  { id: '25-75', label: '1/4 + 3/4', columns: [25, 75] },
];

export const StructurePresetControl: React.FC<StructurePresetControlProps> = ({
  propKey = 'columnStructure',
  onChange,
}) => {
  const {
    actions: { setProp },
    structure,
  } = useNode((node) => ({
    structure: node.data.props[propKey] || '100',
  }));

  const handleSelect = (id: string) => {
    setProp((props: Record<string, unknown>) => {
      props[propKey] = id;
    });
    onChange?.(id);
  };

  return (
    <Container>
      <Label>Column Structure</Label>
      <StructureGrid>
        {STRUCTURE_PRESETS.map(({ id, label, columns }) => (
          <StructurePreview
            key={id}
            $active={structure === id}
            onClick={() => handleSelect(id)}
          >
            <StructureColumns>
              {columns.map((width, i) => (
                <StructureColumn
                  key={i}
                  $width={width}
                  $active={structure === id}
                />
              ))}
            </StructureColumns>
            <StructureLabel $active={structure === id}>{label}</StructureLabel>
          </StructurePreview>
        ))}
      </StructureGrid>
    </Container>
  );
};
