import { useEditor } from '@craftjs/core';
import React from 'react';
import { styled } from 'styled-components';

export * from './ToolbarItem';
export * from './ToolbarSection';
export * from './ToolbarTextInput';
export * from './ToolbarDropdown';

const ToolbarWrapper = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  overflow: hidden;
`;

const ToolbarContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 12px 0;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 3px;

    &:hover {
      background: #9ca3af;
    }
  }
`;

const EmptyState = styled.div`
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  height: 100%;
  color: #9ca3af;
  font-size: 12px;
  line-height: 1.5;

  h2 {
    margin: 0 0 8px 0;
    font-size: 13px;
    font-weight: 600;
    color: #6b7280;
  }

  p {
    margin: 0;
    color: #9ca3af;
  }
`;

export const Toolbar = () => {
  const { active, related } = useEditor((state, query) => {
    // TODO: handle multiple selected elements
    const currentlySelectedNodeId = query.getEvent('selected').first();
    return {
      active: currentlySelectedNodeId,
      related:
        currentlySelectedNodeId && state.nodes[currentlySelectedNodeId].related,
    };
  });

  return (
    <ToolbarWrapper>
      {active && related.toolbar ? (
        <ToolbarContent>{React.createElement(related.toolbar)}</ToolbarContent>
      ) : (
        <EmptyState>
          <h2>No Element Selected</h2>
          <p>Click on a component in the canvas to start editing.</p>
          <p style={{ marginTop: '4px', fontSize: '11px' }}>
            Double-click layers to rename them
          </p>
        </EmptyState>
      )}
    </ToolbarWrapper>
  );
};
