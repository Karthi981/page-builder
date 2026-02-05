import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 0;
`;

const NumberInput = styled.input`
  width: 60px;
  padding: 6px 8px;
  border: 1px solid #e0e0e0;
  border-right: none;
  border-radius: 6px 0 0 6px;
  font-size: 13px;
  background: #fafafa;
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

const UnitSelect = styled.select`
  padding: 6px 4px;
  border: 1px solid #e0e0e0;
  border-radius: 0 6px 6px 0;
  font-size: 12px;
  background: #f5f5f5;
  cursor: pointer;
  min-width: 48px;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }

  &:hover {
    background: #eeeeee;
  }
`;

export type UnitType = 'px' | 'em' | 'rem' | '%' | 'vh' | 'vw' | 'auto';

interface UnitInputProps {
  value: string;
  onChange: (value: string) => void;
  units?: UnitType[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  allowAuto?: boolean;
}

const parseValue = (value: string): { number: number; unit: UnitType } => {
  if (value === 'auto') {
    return { number: 0, unit: 'auto' };
  }
  const match = value.match(/^(-?\d*\.?\d+)(px|em|rem|%|vh|vw)?$/);
  if (match) {
    return {
      number: parseFloat(match[1]) || 0,
      unit: (match[2] as UnitType) || 'px',
    };
  }
  return { number: 0, unit: 'px' };
};

export const UnitInput: React.FC<UnitInputProps> = ({
  value,
  onChange,
  units = ['px', 'em', 'rem', '%'],
  min,
  max,
  step = 1,
  placeholder = '0',
  allowAuto = false,
}) => {
  const parsed = parseValue(value);
  const availableUnits = allowAuto ? [...units, 'auto' as UnitType] : units;

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newNumber = e.target.value;
    if (parsed.unit === 'auto') {
      onChange(`${newNumber}px`);
    } else {
      onChange(`${newNumber}${parsed.unit}`);
    }
  };

  const handleUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newUnit = e.target.value as UnitType;
    if (newUnit === 'auto') {
      onChange('auto');
    } else {
      onChange(`${parsed.number}${newUnit}`);
    }
  };

  return (
    <Container>
      <NumberInput
        type="number"
        value={parsed.unit === 'auto' ? '' : parsed.number}
        onChange={handleNumberChange}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        disabled={parsed.unit === 'auto'}
      />
      <UnitSelect value={parsed.unit} onChange={handleUnitChange}>
        {availableUnits.map((unit) => (
          <option key={unit} value={unit}>
            {unit}
          </option>
        ))}
      </UnitSelect>
    </Container>
  );
};

export default UnitInput;
