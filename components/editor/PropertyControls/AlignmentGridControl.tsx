'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
} from 'lucide-react';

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

const AlignmentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
`;

const AlignButton = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 32px;
  border: 1px solid ${({ $active }) => ($active ? '#3b82f6' : '#e2e8f0')};
  border-radius: 4px;
  background: ${({ $active }) => ($active ? '#eff6ff' : 'white')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#64748b')};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
    background: #f8fafc;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: #e2e8f0;
  margin: 12px 0;
`;

interface AlignmentGridControlProps {
  horizontalPropKey?: string;
  verticalPropKey?: string;
  showHorizontal?: boolean;
  showVertical?: boolean;
}

export const AlignmentGridControl: React.FC<AlignmentGridControlProps> = ({
  horizontalPropKey = 'justifyContent',
  verticalPropKey = 'alignItems',
  showHorizontal = true,
  showVertical = true,
}) => {
  const {
    actions: { setProp },
    horizontal,
    vertical,
  } = useNode((node) => ({
    horizontal: node.data.props[horizontalPropKey] || 'flex-start',
    vertical: node.data.props[verticalPropKey] || 'flex-start',
  }));

  const horizontalOptions = [
    { value: 'flex-start', icon: AlignLeft, label: 'Left' },
    { value: 'center', icon: AlignCenter, label: 'Center' },
    { value: 'flex-end', icon: AlignRight, label: 'Right' },
  ];

  const verticalOptions = [
    { value: 'flex-start', icon: AlignStartVertical, label: 'Top' },
    { value: 'center', icon: AlignCenterVertical, label: 'Center' },
    { value: 'flex-end', icon: AlignEndVertical, label: 'Bottom' },
  ];

  return (
    <Container>
      {showHorizontal && (
        <>
          <Label>Horizontal Alignment</Label>
          <AlignmentGrid>
            {horizontalOptions.map(({ value, icon: Icon, label }) => (
              <AlignButton
                key={value}
                $active={horizontal === value}
                onClick={() =>
                  setProp(
                    (props: Record<string, unknown>) =>
                      (props[horizontalPropKey] = value),
                  )
                }
                title={label}
              >
                <Icon />
              </AlignButton>
            ))}
          </AlignmentGrid>
        </>
      )}

      {showHorizontal && showVertical && <Divider />}

      {showVertical && (
        <>
          <Label>Vertical Alignment</Label>
          <AlignmentGrid>
            {verticalOptions.map(({ value, icon: Icon, label }) => (
              <AlignButton
                key={value}
                $active={vertical === value}
                onClick={() =>
                  setProp(
                    (props: Record<string, unknown>) =>
                      (props[verticalPropKey] = value),
                  )
                }
                title={label}
              >
                <Icon />
              </AlignButton>
            ))}
          </AlignmentGrid>
        </>
      )}
    </Container>
  );
};

// Flex Direction Control
const DirectionContainer = styled.div`
  display: flex;
  gap: 8px;
`;

const DirectionButton = styled.button<{ $active: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 8px;
  border: 1px solid ${({ $active }) => ($active ? '#3b82f6' : '#e2e8f0')};
  border-radius: 6px;
  background: ${({ $active }) => ($active ? '#eff6ff' : 'white')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#64748b')};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
  }

  span {
    font-size: 10px;
    font-weight: 500;
  }
`;

const DirectionPreview = styled.div<{ $direction: 'row' | 'column' }>`
  display: flex;
  flex-direction: ${({ $direction }) => $direction};
  gap: 2px;
  padding: 4px;
  background: #e2e8f0;
  border-radius: 4px;
  width: 40px;
  height: 24px;
  align-items: center;
  justify-content: center;
`;

const DirectionBlock = styled.div`
  width: 8px;
  height: 6px;
  background: #64748b;
  border-radius: 1px;
`;

interface FlexDirectionControlProps {
  propKey?: string;
}

export const FlexDirectionControl: React.FC<FlexDirectionControlProps> = ({
  propKey = 'flexDirection',
}) => {
  const {
    actions: { setProp },
    direction,
  } = useNode((node) => ({
    direction: node.data.props[propKey] || 'row',
  }));

  return (
    <Container>
      <Label>Direction</Label>
      <DirectionContainer>
        <DirectionButton
          $active={direction === 'row'}
          onClick={() =>
            setProp(
              (props: Record<string, unknown>) => (props[propKey] = 'row'),
            )
          }
        >
          <DirectionPreview $direction="row">
            <DirectionBlock />
            <DirectionBlock />
            <DirectionBlock />
          </DirectionPreview>
          <span>Row</span>
        </DirectionButton>
        <DirectionButton
          $active={direction === 'column'}
          onClick={() =>
            setProp(
              (props: Record<string, unknown>) => (props[propKey] = 'column'),
            )
          }
        >
          <DirectionPreview $direction="column">
            <DirectionBlock />
            <DirectionBlock />
          </DirectionPreview>
          <span>Column</span>
        </DirectionButton>
      </DirectionContainer>
    </Container>
  );
};
