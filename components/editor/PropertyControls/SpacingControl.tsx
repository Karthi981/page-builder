import React from 'react';
import { styled } from 'styled-components';
import { ToolbarItem } from '../Toolbar/ToolbarItem';

const SpacingGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding: 12px;
  background: #f5f5f5;
  border-radius: 6px;
  margin-bottom: 12px;
`;

const SpacingLabel = styled.span`
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: #666;
  display: block;
  margin-bottom: 4px;
`;

const SpacingBox = styled.div<{ $position: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  grid-column: ${(props) => {
    switch (props.$position) {
      case 'top':
        return '1 / -1';
      case 'bottom':
        return '1 / -1';
      default:
        return 'auto';
    }
  }};
`;

type SpacingControlProps = {
  label: string;
  propKey: string;
  showTop?: boolean;
  showRight?: boolean;
  showBottom?: boolean;
  showLeft?: boolean;
};

export const SpacingControl: React.FC<SpacingControlProps> = ({
  label,
  propKey,
  showTop = true,
  showRight = true,
  showBottom = true,
  showLeft = true,
}) => {
  return (
    <div>
      <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase">
        {label}
      </h4>
      <SpacingGrid>
        {showTop && (
          <SpacingBox $position="top">
            <div className="w-full">
              <SpacingLabel>Top</SpacingLabel>
              <ToolbarItem propKey={propKey} type="number" index={0} />
            </div>
          </SpacingBox>
        )}
        {showRight && (
          <SpacingBox $position="right">
            <div className="w-full">
              <SpacingLabel>Right</SpacingLabel>
              <ToolbarItem propKey={propKey} type="number" index={1} />
            </div>
          </SpacingBox>
        )}
        {showLeft && (
          <SpacingBox $position="left">
            <div className="w-full">
              <SpacingLabel>Left</SpacingLabel>
              <ToolbarItem propKey={propKey} type="number" index={3} />
            </div>
          </SpacingBox>
        )}
        {showBottom && (
          <SpacingBox $position="bottom">
            <div className="w-full">
              <SpacingLabel>Bottom</SpacingLabel>
              <ToolbarItem propKey={propKey} type="number" index={2} />
            </div>
          </SpacingBox>
        )}
      </SpacingGrid>
    </div>
  );
};
