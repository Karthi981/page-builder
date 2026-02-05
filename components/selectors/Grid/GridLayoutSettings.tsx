'use client';

import React from 'react';
import { useNode, useEditor } from '@craftjs/core';
import { styled } from 'styled-components';
import { BackgroundControl } from '../../editor/PropertyControls/BackgroundControl';
import { BoxModelControl } from '../../editor/PropertyControls/BoxModelControl';

const TabContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #e5e7eb;
  background: #f9fafb;
`;

const Tab = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 12px 16px;
  border: none;
  background: ${({ $active }) => ($active ? '#fff' : 'transparent')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#6b7280')};
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.15s ease;
  border-bottom: 2px solid
    ${({ $active }) => ($active ? '#3b82f6' : 'transparent')};

  &:hover {
    color: #3b82f6;
  }
`;

const TabContent = styled.div`
  padding: 0;
`;

const ControlGroup = styled.div`
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;

  &:last-child {
    border-bottom: none;
  }
`;

const ControlLabel = styled.h4`
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: #374151;
  margin: 0 0 12px 0;
  letter-spacing: 0.5px;
`;

const InputRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Label = styled.label`
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: #64748b;
`;

const Input = styled.input`
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 12px;
  background: #fff;
  color: #374151;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
  }
`;

const PresetGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 16px;
`;

const PresetButton = styled.button<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px 8px;
  border: 1px solid ${({ $active }) => ($active ? '#ec4899' : '#e5e7eb')};
  border-radius: 8px;
  background: ${({ $active }) =>
    $active ? 'rgba(236, 72, 153, 0.1)' : '#fff'};
  cursor: pointer;
  transition: all 0.15s ease;
  gap: 4px;

  &:hover {
    border-color: #ec4899;
    background: rgba(236, 72, 153, 0.05);
  }

  span {
    font-size: 9px;
    color: #6b7280;
  }
`;

const GridPreview = styled.div<{ $cols: number; $rows: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $cols }) => $cols}, 1fr);
  grid-template-rows: repeat(${({ $rows }) => $rows}, 1fr);
  gap: 2px;
  width: 32px;
  height: 24px;
`;

const PreviewCell = styled.div`
  background: #ec4899;
  border-radius: 1px;
`;

const CellCountInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  background: #f9fafb;
  border-radius: 8px;
  margin-top: 12px;

  span {
    font-size: 12px;
    color: #374151;
  }

  button {
    padding: 6px 12px;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
    background: #fff;
    font-size: 11px;
    color: #6b7280;
    cursor: pointer;
    transition: all 0.15s ease;

    &:hover {
      border-color: #ec4899;
      color: #ec4899;
    }
  }
`;

// Grid presets (max 4×4)
const GRID_PRESETS = [
  { cols: 2, rows: 1, label: '2 Col' },
  { cols: 3, rows: 1, label: '3 Col' },
  { cols: 4, rows: 1, label: '4 Col' },
  { cols: 2, rows: 2, label: '2×2' },
  { cols: 3, rows: 2, label: '3×2' },
  { cols: 4, rows: 2, label: '4×2' },
  { cols: 3, rows: 3, label: '3×3' },
  { cols: 4, rows: 4, label: '4×4' },
];

export function GridLayoutSettings() {
  const [activeTab, setActiveTab] = React.useState<'layout' | 'style'>(
    'layout',
  );

  const {
    actions: { setProp },
    columns,
    rows,
    gap,
    width,
    minHeight,
    linkedNodes,
  } = useNode((node) => ({
    columns: node.data.props.columns || 3,
    rows: node.data.props.rows || 1,
    gap: node.data.props.gap || 16,
    width: node.data.props.width || '100%',
    minHeight: node.data.props.minHeight || '150px',
    linkedNodes: node.data.linkedNodes || {},
  }));

  const { actions } = useEditor();

  const MAX_CELLS = 16;
  const totalCells = columns * rows;

  // Function to update visibility of all cells
  const updateCellVisibility = (newColumns: number, newRows: number) => {
    const newTotalCells = newColumns * newRows;

    // Update visibility for all cells
    for (let i = 0; i < MAX_CELLS; i++) {
      const cellId = linkedNodes[`cell_${i}`];
      if (cellId) {
        actions.setProp(cellId, (props: Record<string, unknown>) => {
          props.isVisible = i < newTotalCells;
        });
      }
    }
  };

  const handlePresetClick = (preset: { cols: number; rows: number }) => {
    setProp((props: Record<string, unknown>) => {
      props.columns = preset.cols;
      props.rows = preset.rows;
    });
    updateCellVisibility(preset.cols, preset.rows);
  };

  const handleColumnsChange = (newColumns: number) => {
    setProp((props: Record<string, unknown>) => {
      props.columns = newColumns;
    });
    updateCellVisibility(newColumns, rows);
  };

  const handleRowsChange = (newRows: number) => {
    setProp((props: Record<string, unknown>) => {
      props.rows = newRows;
    });
    updateCellVisibility(columns, newRows);
  };

  return (
    <>
      <TabContainer>
        <Tab
          $active={activeTab === 'layout'}
          onClick={() => setActiveTab('layout')}
        >
          Layout
        </Tab>
        <Tab
          $active={activeTab === 'style'}
          onClick={() => setActiveTab('style')}
        >
          Style
        </Tab>
      </TabContainer>

      <TabContent>
        {activeTab === 'layout' && (
          <>
            <ControlGroup>
              <ControlLabel>Grid Presets</ControlLabel>
              <PresetGrid>
                {GRID_PRESETS.map((preset, i) => (
                  <PresetButton
                    key={i}
                    $active={columns === preset.cols && rows === preset.rows}
                    onClick={() => handlePresetClick(preset)}
                  >
                    <GridPreview $cols={preset.cols} $rows={preset.rows}>
                      {Array.from({ length: preset.cols * preset.rows }).map(
                        (_, j) => (
                          <PreviewCell key={j} />
                        ),
                      )}
                    </GridPreview>
                    <span>{preset.label}</span>
                  </PresetButton>
                ))}
              </PresetGrid>
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Grid Structure</ControlLabel>
              <InputRow>
                <InputGroup>
                  <Label>Columns</Label>
                  <Input
                    type="number"
                    min={1}
                    max={4}
                    value={columns}
                    onChange={(e) => {
                      const newCols = Math.max(
                        1,
                        Math.min(4, parseInt(e.target.value) || 1),
                      );
                      handleColumnsChange(newCols);
                    }}
                  />
                </InputGroup>
                <InputGroup>
                  <Label>Rows</Label>
                  <Input
                    type="number"
                    min={1}
                    max={4}
                    value={rows}
                    onChange={(e) => {
                      const newRows = Math.max(
                        1,
                        Math.min(4, parseInt(e.target.value) || 1),
                      );
                      handleRowsChange(newRows);
                    }}
                  />
                </InputGroup>
              </InputRow>

              <CellCountInfo>
                <span>
                  Grid:{' '}
                  <strong>
                    {columns} × {rows}
                  </strong>{' '}
                  = {totalCells} cells
                </span>
              </CellCountInfo>
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Gap & Size</ControlLabel>
              <InputRow>
                <InputGroup>
                  <Label>Gap (px)</Label>
                  <Input
                    type="number"
                    value={gap}
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.gap = parseInt(e.target.value) || 0),
                      )
                    }
                  />
                </InputGroup>
                <InputGroup>
                  <Label>Min Height</Label>
                  <Input
                    type="text"
                    value={minHeight}
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.minHeight = e.target.value),
                      )
                    }
                    placeholder="e.g., 150px"
                  />
                </InputGroup>
              </InputRow>
              <InputRow style={{ marginTop: '12px' }}>
                <InputGroup>
                  <Label>Width</Label>
                  <Input
                    type="text"
                    value={width}
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.width = e.target.value),
                      )
                    }
                    placeholder="e.g., 100%"
                  />
                </InputGroup>
              </InputRow>
            </ControlGroup>
          </>
        )}

        {activeTab === 'style' && (
          <>
            <ControlGroup>
              <ControlLabel>Background</ControlLabel>
              <BackgroundControl colorPropKey="background" />
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Spacing</ControlLabel>
              <BoxModelControl
                marginPropKey="margin"
                paddingPropKey="padding"
                showMargin={true}
                showPadding={true}
              />
            </ControlGroup>
          </>
        )}
      </TabContent>
    </>
  );
}
