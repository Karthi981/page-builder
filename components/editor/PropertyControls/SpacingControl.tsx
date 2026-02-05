import React, { useState, useEffect } from 'react';
import { styled } from 'styled-components';
import { Link, Unlink } from 'lucide-react';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const BoxModelPreview = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  background: #f8f9fa;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const MarginLayer = styled.div<{ $margin: SpacingValue }>`
  position: absolute;
  inset: 0;
  background: rgba(255, 193, 7, 0.15);
  border: 1px dashed #ffc107;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: ${(props) => props.$margin.top};
  padding-right: ${(props) => props.$margin.right};
  padding-bottom: ${(props) => props.$margin.bottom};
  padding-left: ${(props) => props.$margin.left};
`;

const PaddingLayer = styled.div<{ $padding: SpacingValue }>`
  position: relative;
  width: 100%;
  height: 100%;
  background: rgba(76, 175, 80, 0.15);
  border: 1px dashed #4caf50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: ${(props) => props.$padding.top};
  padding-right: ${(props) => props.$padding.right};
  padding-bottom: ${(props) => props.$padding.bottom};
  padding-left: ${(props) => props.$padding.left};
`;

const ContentBox = styled.div`
  background: rgba(33, 150, 243, 0.25);
  border: 1px dashed #2196f3;
  padding: 6px 10px;
  font-size: 10px;
  color: #1565c0;
  border-radius: 4px;
  white-space: nowrap;
`;

const InputsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const InputRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const InputLabel = styled.label`
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: #666;
`;

const Input = styled.input`
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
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

const LinkButton = styled.button<{ $linked: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid ${({ $linked }) => ($linked ? '#3b82f6' : '#e0e0e0')};
  border-radius: 6px;
  background: ${({ $linked }) => ($linked ? '#eff6ff' : '#fafafa')};
  color: ${({ $linked }) => ($linked ? '#3b82f6' : '#666')};
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    border-color: #3b82f6;
    background: #eff6ff;
    color: #3b82f6;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const UnitSelect = styled.select`
  padding: 6px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 12px;
  background: #f5f5f5;
  cursor: pointer;
  min-width: 50px;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

const Label = styled.h4`
  font-size: 12px;
  font-weight: 600;
  color: #374151;
  text-transform: uppercase;
  margin: 0 0 8px 0;
`;

export interface SpacingValue {
  top: string;
  right: string;
  bottom: string;
  left: string;
}

type UnitType = 'px' | 'em' | 'rem' | '%';

const parseValue = (val: string): { num: number; unit: UnitType } => {
  const match = val.match(/^(-?\d*\.?\d+)(px|em|rem|%)?$/);
  if (match) {
    return { num: parseFloat(match[1]) || 0, unit: (match[2] as UnitType) || 'px' };
  }
  return { num: 0, unit: 'px' };
};

interface SpacingControlProps {
  value: SpacingValue;
  onChange: (value: SpacingValue) => void;
  label?: string;
  showPreview?: boolean;
  previewType?: 'margin' | 'padding';
}

export const SpacingControl: React.FC<SpacingControlProps> = ({
  value,
  onChange,
  label,
  showPreview = true,
  previewType = 'padding',
}) => {
  const [linked, setLinked] = useState(false);
  const [unit, setUnit] = useState<UnitType>('px');

  // Detect unit from first value on mount
  useEffect(() => {
    const parsed = parseValue(value.top);
    setUnit(parsed.unit);
    
    // Check if all values are the same
    const parsedAll = {
      top: parseValue(value.top),
      right: parseValue(value.right),
      bottom: parseValue(value.bottom),
      left: parseValue(value.left),
    };
    const allSame =
      parsedAll.top.num === parsedAll.right.num &&
      parsedAll.right.num === parsedAll.bottom.num &&
      parsedAll.bottom.num === parsedAll.left.num;
    if (allSame) {
      setLinked(true);
    }
  }, []);

  const handleValueChange = (side: keyof SpacingValue, newValue: string) => {
    const numValue = parseFloat(newValue) || 0;
    const valueWithUnit = `${numValue}${unit}`;

    if (linked) {
      onChange({
        top: valueWithUnit,
        right: valueWithUnit,
        bottom: valueWithUnit,
        left: valueWithUnit,
      });
    } else {
      onChange({
        ...value,
        [side]: valueWithUnit,
      });
    }
  };

  const handleUnitChange = (newUnit: UnitType) => {
    setUnit(newUnit);
    const parsed = {
      top: parseValue(value.top),
      right: parseValue(value.right),
      bottom: parseValue(value.bottom),
      left: parseValue(value.left),
    };
    onChange({
      top: `${parsed.top.num}${newUnit}`,
      right: `${parsed.right.num}${newUnit}`,
      bottom: `${parsed.bottom.num}${newUnit}`,
      left: `${parsed.left.num}${newUnit}`,
    });
  };

  const getNumericValue = (val: string): string => {
    const parsed = parseValue(val);
    return parsed.num.toString();
  };

  const previewValue = value;
  const defaultSpacing = { top: '0px', right: '0px', bottom: '0px', left: '0px' };

  return (
    <Container>
      {label && <Label>{label}</Label>}
      
      {showPreview && (
        <BoxModelPreview>
          <MarginLayer $margin={previewType === 'margin' ? previewValue : defaultSpacing}>
            <PaddingLayer $padding={previewType === 'padding' ? previewValue : defaultSpacing}>
              <ContentBox>Content</ContentBox>
            </PaddingLayer>
          </MarginLayer>
        </BoxModelPreview>
      )}

      <InputsContainer>
        <InputRow>
          <InputGroup>
            <InputLabel>Top</InputLabel>
            <Input
              type="number"
              value={getNumericValue(value.top)}
              onChange={(e) => handleValueChange('top', e.target.value)}
            />
          </InputGroup>
          <InputGroup>
            <InputLabel>Right</InputLabel>
            <Input
              type="number"
              value={getNumericValue(value.right)}
              onChange={(e) => handleValueChange('right', e.target.value)}
            />
          </InputGroup>
        </InputRow>
        <InputRow>
          <InputGroup>
            <InputLabel>Bottom</InputLabel>
            <Input
              type="number"
              value={getNumericValue(value.bottom)}
              onChange={(e) => handleValueChange('bottom', e.target.value)}
            />
          </InputGroup>
          <InputGroup>
            <InputLabel>Left</InputLabel>
            <Input
              type="number"
              value={getNumericValue(value.left)}
              onChange={(e) => handleValueChange('left', e.target.value)}
            />
          </InputGroup>
        </InputRow>
        <InputRow>
          <LinkButton 
            $linked={linked} 
            onClick={() => setLinked(!linked)} 
            title={linked ? 'Unlink values' : 'Link values'}
            type="button"
          >
            {linked ? <Link /> : <Unlink />}
          </LinkButton>
          <UnitSelect value={unit} onChange={(e) => handleUnitChange(e.target.value as UnitType)}>
            <option value="px">px</option>
            <option value="em">em</option>
            <option value="rem">rem</option>
            <option value="%">%</option>
          </UnitSelect>
        </InputRow>
      </InputsContainer>
    </Container>
  );
};
