import React from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';

const ToggleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  margin-bottom: 12px;
`;

const ToggleButton = styled.button<{ $active: boolean }>`
  padding: 8px 4px;
  border: 2px solid ${(props) => (props.$active ? '#3880ff' : '#e0e0e0')};
  background: ${(props) => (props.$active ? '#e3f2fd' : '#fff')};
  color: ${(props) => (props.$active ? '#3880ff' : '#666')};
  border-radius: 4px;
  cursor: pointer;
  font-size: 11px;
  font-weight: 600;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3880ff;
  }
`;

type AlignmentControlProps = {
  label: string;
  propKey: string;
  options: { value: string; label: string; icon?: string }[];
};

export const AlignmentControl: React.FC<AlignmentControlProps> = ({
  label,
  propKey,
  options,
}) => {
  const {
    actions: { setProp },
    propValue,
  } = useNode((node) => ({
    propValue: node.data.props[propKey],
  }));

  return (
    <div>
      <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase">
        {label}
      </h4>
      <ToggleGrid>
        {options.map((option) => (
          <ToggleButton
            key={option.value}
            $active={propValue === option.value}
            onClick={() => {
              setProp((props: Record<string, unknown>) => {
                props[propKey] = option.value;
              });
            }}
            title={option.label}
          >
            {option.icon || option.label}
          </ToggleButton>
        ))}
      </ToggleGrid>
    </div>
  );
};
