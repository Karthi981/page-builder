'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';
// ToolbarSection import removed - using custom tabs
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import { ColumnWidthControl } from '../../editor/PropertyControls/ColumnWidthControl';
import { AlignmentGridControl } from '../../editor/PropertyControls/AlignmentGridControl';
import { BoxModelControl } from '../../editor/PropertyControls/BoxModelControl';
import { BackgroundControl } from '../../editor/PropertyControls/BackgroundControl';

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

export function ColumnSettings() {
  const [activeTab, setActiveTab] = React.useState<
    'layout' | 'style' | 'advanced'
  >('layout');

  const {
    actions: { setProp },
    minHeight,
    borderRadius,
    borderWidth,
  } = useNode((node) => ({
    minHeight: node.data.props.minHeight || '100px',
    borderRadius: node.data.props.borderRadius || 0,
    borderWidth: node.data.props.borderWidth || 0,
  }));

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
        <Tab
          $active={activeTab === 'advanced'}
          onClick={() => setActiveTab('advanced')}
        >
          Advanced
        </Tab>
      </TabContainer>

      <TabContent>
        {activeTab === 'layout' && (
          <>
            <ControlGroup>
              <ControlLabel>Column Width</ControlLabel>
              <ColumnWidthControl propKey="width" />
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Minimum Height</ControlLabel>
              <InputGroup>
                <Input
                  type="text"
                  value={minHeight}
                  onChange={(e) =>
                    setProp(
                      (props: Record<string, unknown>) =>
                        (props.minHeight = e.target.value),
                    )
                  }
                  placeholder="e.g., 100px, 50vh"
                />
              </InputGroup>
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Content Alignment</ControlLabel>
              <AlignmentGridControl
                horizontalPropKey="horizontalAlign"
                verticalPropKey="verticalAlign"
                showHorizontal={true}
                showVertical={true}
              />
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
                paddingPropKey="padding"
                showMargin={false}
                showPadding={true}
              />
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Border</ControlLabel>
              <InputRow>
                <InputGroup>
                  <Label>Radius (px)</Label>
                  <Input
                    type="number"
                    value={borderRadius}
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.borderRadius = parseInt(e.target.value)),
                      )
                    }
                  />
                </InputGroup>
                <InputGroup>
                  <Label>Width (px)</Label>
                  <Input
                    type="number"
                    value={borderWidth}
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.borderWidth = parseInt(e.target.value)),
                      )
                    }
                  />
                </InputGroup>
              </InputRow>

              {borderWidth > 0 && (
                <div style={{ marginTop: 12 }}>
                  <ToolbarItem
                    propKey="borderColor"
                    type="color"
                    label="Border Color"
                    full
                  />
                </div>
              )}
            </ControlGroup>
          </>
        )}

        {activeTab === 'advanced' && (
          <>
            <ControlGroup>
              <ControlLabel>Responsive Width</ControlLabel>
              <p
                style={{ fontSize: 11, color: '#6b7280', margin: '0 0 12px 0' }}
              >
                Set different widths for tablet and mobile views.
              </p>
              <InputRow>
                <InputGroup>
                  <Label>Tablet</Label>
                  <Input
                    type="text"
                    placeholder="e.g., 50%"
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.tabletWidth = e.target.value),
                      )
                    }
                  />
                </InputGroup>
                <InputGroup>
                  <Label>Mobile</Label>
                  <Input
                    type="text"
                    placeholder="e.g., 100%"
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.mobileWidth = e.target.value),
                      )
                    }
                  />
                </InputGroup>
              </InputRow>
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Custom CSS Class</ControlLabel>
              <ToolbarItem propKey="className" type="text" label="" full />
            </ControlGroup>
          </>
        )}
      </TabContent>
    </>
  );
}
