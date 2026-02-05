'use client';

import React from 'react';
import { useNode, useEditor, Element } from '@craftjs/core';
import { styled } from 'styled-components';
import { GridLayoutSettings } from './GridLayoutSettings';

interface GridLayoutProps {
  // Grid structure
  columns?: number;
  rows?: number;
  gap?: number;

  // Sizing
  width?: string;
  minHeight?: string;

  // Spacing
  padding?: string[];
  margin?: string[];

  // Background
  background?: {
    r: number | string;
    g: number | string;
    b: number | string;
    a: number | string;
  };

  children?: React.ReactNode;
}

const GridLabel = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  background: #ec4899;
  color: white;
  font-size: 9px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 0 0 4px 0;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
  z-index: 10;
`;

const GridWrapper = styled.div<{
  $columns: number;
  $rows: number;
  $gap: number;
  $padding: string;
  $margin: string;
  $width: string;
  $minHeight: string;
  $background: string;
  $isEditing: boolean;
}>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, 1fr);
  grid-template-rows: repeat(${({ $rows }) => $rows}, 1fr);
  gap: ${({ $gap }) => $gap}px;
  padding: ${({ $padding }) => $padding};
  margin: ${({ $margin }) => $margin};
  width: ${({ $width }) => $width};
  min-height: ${({ $minHeight }) => $minHeight};
  background-color: ${({ $background }) => $background};
  position: relative;
  border: ${({ $isEditing }) => ($isEditing ? '1px dashed #e5e7eb' : 'none')};
  border-radius: 4px;
  transition: border-color 0.15s ease;

  ${({ $isEditing }) =>
    $isEditing &&
    `
    &:hover {
      border-color: #ec4899;
    }

    &:hover > ${GridLabel} {
      opacity: 1;
    }
  `}
`;

export function GridLayout(props: GridLayoutProps) {
  const {
    columns = 3,
    rows = 1,
    gap = 16,
    padding = ['16', '16', '16', '16'],
    margin = ['0', '0', '0', '0'],
    width = '100%',
    minHeight = '150px',
    background = { r: 255, g: 255, b: 255, a: 0 },
  } = props;

  const {
    connectors: { connect, drag },
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const backgroundColor = background
    ? `rgba(${background.r}, ${background.g}, ${background.b}, ${background.a})`
    : 'transparent';

  const paddingValue = Array.isArray(padding)
    ? `${padding[0]}px ${padding[1]}px ${padding[2]}px ${padding[3]}px`
    : padding;

  const marginValue = Array.isArray(margin)
    ? `${margin[0]}px ${margin[1]}px ${margin[2]}px ${margin[3]}px`
    : margin;

  // Max cells we support (4x4 = 16)
  const MAX_CELLS = 16;
  const totalCells = columns * rows;

  // Generate all possible cells up to MAX - they persist across re-renders
  // We only display the ones within the current grid dimensions
  const cells = [];
  for (let i = 0; i < MAX_CELLS; i++) {
    const isVisible = i < totalCells;
    cells.push(
      <Element
        key={`cell_${i}`}
        id={`cell_${i}`}
        canvas
        is={GridCell}
        cellIndex={i + 1}
        isVisible={isVisible}
      />,
    );
  }

  return (
    <GridWrapper
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      $columns={columns}
      $rows={rows}
      $gap={gap}
      $padding={paddingValue}
      $margin={marginValue}
      $width={width}
      $minHeight={minHeight}
      $background={backgroundColor}
      $isEditing={enabled}
    >
      {enabled && (
        <GridLabel>
          Grid {columns}×{rows}
        </GridLabel>
      )}
      {cells}
    </GridWrapper>
  );
}

GridLayout.craft = {
  displayName: 'Grid',
  props: {
    columns: 3,
    rows: 1,
    gap: 16,
    padding: ['16', '16', '16', '16'],
    margin: ['0', '0', '0', '0'],
    width: '100%',
    minHeight: '150px',
    background: { r: 255, g: 255, b: 255, a: 0 },
  },
  related: {
    toolbar: GridLayoutSettings,
  },
  rules: {
    canDrag: () => true,
    canMoveIn: () => false, // Don't allow direct drops - only into cells
  },
};

// GridCell component - each cell in the grid
interface GridCellProps {
  cellIndex?: number;
  isVisible?: boolean;

  // Alignment
  verticalAlign?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  horizontalAlign?: 'flex-start' | 'center' | 'flex-end' | 'stretch';

  // Background
  background?: {
    r: number | string;
    g: number | string;
    b: number | string;
    a: number | string;
  };

  // Padding
  padding?: string[];

  children?: React.ReactNode;
}

const CellLabel = styled.div`
  position: absolute;
  top: 2px;
  right: 2px;
  background: rgba(236, 72, 153, 0.8);
  color: white;
  font-size: 8px;
  font-weight: 600;
  padding: 1px 4px;
  border-radius: 2px;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
  z-index: 5;
`;

const CellWrapper = styled.div<{
  $verticalAlign: string;
  $horizontalAlign: string;
  $background: string;
  $padding: string;
  $isEditing: boolean;
  $isEmpty: boolean;
  $isVisible: boolean;
}>`
  display: ${({ $isVisible }) => ($isVisible ? 'flex' : 'none')};
  flex-direction: column;
  justify-content: ${({ $verticalAlign }) => $verticalAlign};
  align-items: ${({ $horizontalAlign }) => $horizontalAlign};
  background-color: ${({ $background }) => $background};
  padding: ${({ $padding }) => $padding};
  position: relative;
  min-height: 80px;
  border: ${({ $isEditing }) => ($isEditing ? '1px dashed #d1d5db' : 'none')};
  border-radius: 4px;
  transition: all 0.15s ease;

  ${({ $isEditing }) =>
    $isEditing &&
    `
    &:hover {
      border-color: #ec4899;
      background-color: rgba(236, 72, 153, 0.05);
    }

    &:hover > ${CellLabel} {
      opacity: 1;
    }
  `}
`;

const EmptyCellPlaceholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  font-size: 11px;
  text-align: center;
  flex: 1;
  width: 100%;

  &:hover {
    color: #ec4899;
  }
`;

export function GridCell(props: GridCellProps) {
  const {
    cellIndex = 1,
    isVisible = true,
    verticalAlign = 'flex-start',
    horizontalAlign = 'stretch',
    background = { r: 255, g: 255, b: 255, a: 0 },
    padding = ['8', '8', '8', '8'],
    children,
  } = props;

  const {
    connectors: { connect },
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const backgroundColor = background
    ? `rgba(${background.r}, ${background.g}, ${background.b}, ${background.a})`
    : 'transparent';

  const paddingValue = Array.isArray(padding)
    ? `${padding[0]}px ${padding[1]}px ${padding[2]}px ${padding[3]}px`
    : padding;

  const hasChildren = React.Children.count(children) > 0;

  return (
    <CellWrapper
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      $verticalAlign={verticalAlign}
      $horizontalAlign={horizontalAlign}
      $background={backgroundColor}
      $padding={paddingValue}
      $isEditing={enabled}
      $isEmpty={!hasChildren}
      $isVisible={isVisible}
    >
      {enabled && <CellLabel>Cell {cellIndex}</CellLabel>}
      {hasChildren ? (
        children
      ) : enabled ? (
        <EmptyCellPlaceholder>+ Drop here</EmptyCellPlaceholder>
      ) : null}
    </CellWrapper>
  );
}

GridCell.craft = {
  displayName: 'GridCell',
  props: {
    cellIndex: 1,
    isVisible: true,
    verticalAlign: 'flex-start',
    horizontalAlign: 'stretch',
    background: { r: 255, g: 255, b: 255, a: 0 },
    padding: ['8', '8', '8', '8'],
  },
  rules: {
    canDrag: () => false, // Cells shouldn't be dragged out of grid
    canMoveIn: () => true, // Allow any component to be dropped
  },
};
