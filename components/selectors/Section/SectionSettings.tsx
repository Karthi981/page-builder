'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';
import { ToolbarItem } from '../../editor/Toolbar/ToolbarItem';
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

const ContentWidthToggle = styled.div`
  display: flex;
  gap: 8px;
`;

const WidthButton = styled.button<{ $active: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px;
  border: 1px solid ${({ $active }) => ($active ? '#3b82f6' : '#e5e7eb')};
  border-radius: 8px;
  background: ${({ $active }) => ($active ? '#eff6ff' : '#fff')};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
  }
`;

const WidthPreview = styled.div<{ $type: 'full' | 'boxed' }>`
  width: 48px;
  height: 24px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  position: relative;
  background: #f3f4f6;

  &::after {
    content: '';
    position: absolute;
    top: 4px;
    bottom: 4px;
    left: ${({ $type }) => ($type === 'full' ? '4px' : '12px')};
    right: ${({ $type }) => ($type === 'full' ? '4px' : '12px')};
    background: #3b82f6;
    border-radius: 2px;
  }
`;

const WidthLabel = styled.span<{ $active: boolean }>`
  font-size: 10px;
  font-weight: 500;
  color: ${({ $active }) => ($active ? '#3b82f6' : '#6b7280')};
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

export const SectionSettings = () => {
  const [activeTab, setActiveTab] = React.useState<
    'layout' | 'style' | 'advanced'
  >('layout');

  const {
    actions: { setProp },
    contentWidth,
    boxedMaxWidth,
    gap,
    minHeight,
    height,
  } = useNode((node) => ({
    contentWidth: node.data.props.contentWidth || 'full',
    boxedMaxWidth: node.data.props.boxedMaxWidth || 1200,
    gap: node.data.props.gap || 20,
    minHeight: node.data.props.minHeight || 100,
    height: node.data.props.height || 'auto',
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
              <ControlLabel>Content Width</ControlLabel>
              <ContentWidthToggle>
                <WidthButton
                  $active={contentWidth === 'full'}
                  onClick={() =>
                    setProp(
                      (props: Record<string, unknown>) =>
                        (props.contentWidth = 'full'),
                    )
                  }
                >
                  <WidthPreview $type="full" />
                  <WidthLabel $active={contentWidth === 'full'}>
                    Full Width
                  </WidthLabel>
                </WidthButton>
                <WidthButton
                  $active={contentWidth === 'boxed'}
                  onClick={() =>
                    setProp(
                      (props: Record<string, unknown>) =>
                        (props.contentWidth = 'boxed'),
                    )
                  }
                >
                  <WidthPreview $type="boxed" />
                  <WidthLabel $active={contentWidth === 'boxed'}>
                    Boxed
                  </WidthLabel>
                </WidthButton>
              </ContentWidthToggle>

              {contentWidth === 'boxed' && (
                <InputGroup style={{ marginTop: 12 }}>
                  <Label>Max Width (px)</Label>
                  <Input
                    type="number"
                    value={boxedMaxWidth}
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.boxedMaxWidth = parseInt(e.target.value)),
                      )
                    }
                  />
                </InputGroup>
              )}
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
                  <Label>Min Height (px)</Label>
                  <Input
                    type="number"
                    value={minHeight}
                    onChange={(e) =>
                      setProp(
                        (props: Record<string, unknown>) =>
                          (props.minHeight = parseInt(e.target.value)),
                      )
                    }
                  />
                </InputGroup>
              </InputRow>

              <InputGroup style={{ marginTop: 12 }}>
                <Label>Height</Label>
                <Select
                  value={height}
                  onChange={(e) =>
                    setProp(
                      (props: Record<string, unknown>) =>
                        (props.height = e.target.value),
                    )
                  }
                >
                  <option value="auto">Auto</option>
                  <option value="100vh">Full Screen (100vh)</option>
                  <option value="50vh">Half Screen (50vh)</option>
                  <option value="fit-content">Fit Content</option>
                </Select>
              </InputGroup>
            </ControlGroup>
          </>
        )}

        {activeTab === 'style' && (
          <>
            <ControlGroup>
              <ControlLabel>Background</ControlLabel>
              <BackgroundControl
                colorPropKey="background"
                imagePropKey="backgroundImageUrl"
                imageSizePropKey="backgroundImageSize"
                imagePositionPropKey="backgroundImagePosition"
                imageRepeatPropKey="backgroundImageRepeat"
              />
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
              <ControlLabel>Responsive Settings</ControlLabel>
              <p style={{ fontSize: 11, color: '#6b7280', margin: 0 }}>
                Configure how this section behaves on different devices.
              </p>

              <InputGroup style={{ marginTop: 12 }}>
                <Label>Tablet Column Structure</Label>
                <Select
                  onChange={(e) =>
                    setProp(
                      (props: Record<string, unknown>) =>
                        (props.tabletColumnStructure = e.target.value),
                    )
                  }
                >
                  <option value="">Inherit from Desktop</option>
                  <option value="100">1 Column (Stack)</option>
                  <option value="50-50">2 Equal Columns</option>
                  <option value="33-33-33">3 Equal Columns</option>
                </Select>
              </InputGroup>

              <InputGroup style={{ marginTop: 12 }}>
                <Label>Mobile Column Structure</Label>
                <Select
                  onChange={(e) =>
                    setProp(
                      (props: Record<string, unknown>) =>
                        (props.mobileColumnStructure = e.target.value),
                    )
                  }
                >
                  <option value="">Inherit (Stack)</option>
                  <option value="100">1 Column (Stack)</option>
                  <option value="50-50">2 Equal Columns</option>
                </Select>
              </InputGroup>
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
};
