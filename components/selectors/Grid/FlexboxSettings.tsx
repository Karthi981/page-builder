'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
import {
  AlignmentGridControl,
  FlexDirectionControl,
} from '../../editor/PropertyControls/AlignmentGridControl';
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

const Select = styled.select`
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 12px;
  background: #fff;
  color: #374151;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

export function FlexboxSettings() {
  const [activeTab, setActiveTab] = React.useState<
    'layout' | 'style' | 'advanced'
  >('layout');

  const {
    actions: { setProp },
    gap,
    wrap,
    width,
    minHeight,
  } = useNode((node) => ({
    gap: node.data.props.gap || 16,
    wrap: node.data.props.wrap || 'wrap',
    width: node.data.props.width || '100%',
    minHeight: node.data.props.minHeight || '100px',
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
              <ControlLabel>Direction</ControlLabel>
              <FlexDirectionControl propKey="direction" />
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Layout Settings</ControlLabel>
              <InputRow>
                <InputGroup>
                  <Label>Gap (px)</Label>
                  <Input
                    type="number"
                    value={gap}
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.gap = parseInt(e.target.value)),
                      )
                    }
                  />
                </InputGroup>
                <InputGroup>
                  <Label>Wrap</Label>
                  <Select
                    value={wrap}
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.wrap = e.target.value),
                      )
                    }
                  >
                    <option value="wrap">Wrap</option>
                    <option value="nowrap">No Wrap</option>
                  </Select>
                </InputGroup>
              </InputRow>
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Alignment</ControlLabel>
              <AlignmentGridControl
                horizontalPropKey="justifyContent"
                verticalPropKey="alignItems"
                showHorizontal={true}
                showVertical={true}
              />
            </ControlGroup>

            <ControlGroup>
              <ControlLabel>Size</ControlLabel>
              <InputRow>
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
                    placeholder="e.g., 100%, 500px"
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
                    placeholder="e.g., 100px"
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

        {activeTab === 'advanced' && (
          <>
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
