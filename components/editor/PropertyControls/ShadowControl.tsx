import React from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';

const ShadowGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-bottom: 12px;
`;

const ShadowButton = styled.button<{ $active: boolean }>`
  padding: 12px 8px;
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

const SHADOW_OPTIONS = [
  { label: 'None', value: 0 },
  { label: 'SM', value: 2 },
  { label: 'MD', value: 4 },
  { label: 'LG', value: 8 },
  { label: 'XL', value: 12 },
  { label: 'XXL', value: 16 },
];

type ShadowControlProps = {
  propKey?: string;
};

export const ShadowControl: React.FC<ShadowControlProps> = ({
  propKey = 'shadow',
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
        Shadow
      </h4>
      <ShadowGrid>
        {SHADOW_OPTIONS.map((option) => (
          <ShadowButton
            key={option.value}
            $active={propValue === option.value}
            onClick={() => {
              setProp((props: Record<string, unknown>) => {
                props[propKey] = option.value;
              });
            }}
          >
            {option.label}
          </ShadowButton>
        ))}
      </ShadowGrid>
    </div>
  );
};
