'use client';

import React, { useState, createContext, useContext } from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';

// Context for hover state tab
interface HoverStateContextType {
  activeTab: 'normal' | 'hover';
  hoverMode: 'group' | 'independent';
  getPropKey: (basePropKey: string) => string;
}

const HoverStateContext = createContext<HoverStateContextType>({
  activeTab: 'normal',
  hoverMode: 'independent',
  getPropKey: (key) => key,
});

export const useHoverState = () => useContext(HoverStateContext);

const Container = styled.div`
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
`;

const TabsContainer = styled.div`
  display: flex;
  background: #e2e8f0;
`;

const Tab = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 10px 16px;
  border: none;
  background: ${({ $active }) => ($active ? 'white' : 'transparent')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#64748b')};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &:hover {
    color: #3b82f6;
  }
`;

const Content = styled.div`
  padding: 12px;
`;

const ModeToggle = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
  padding: 4px;
  background: #e2e8f0;
  border-radius: 6px;
`;

const ModeButton = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 6px 10px;
  border: none;
  border-radius: 4px;
  background: ${({ $active }) => ($active ? 'white' : 'transparent')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#64748b')};
  font-size: 10px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    color: #3b82f6;
  }
`;

const TransitionSection = styled.div`
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #e2e8f0;
`;

const Label = styled.label`
  display: block;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: #64748b;
  margin-bottom: 6px;
`;

const SliderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Slider = styled.input`
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: #e2e8f0;
  -webkit-appearance: none;
  appearance: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }

  &::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }
`;

const SliderValue = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: #374151;
  min-width: 50px;
  text-align: right;
`;

const InfoText = styled.p`
  font-size: 10px;
  color: #94a3b8;
  margin: 8px 0 0;
  line-height: 1.4;
`;

interface HoverStateControlProps {
  children: React.ReactNode;
  showModeToggle?: boolean;
  modePropKey?: string;
  transitionPropKey?: string;
}

export const HoverStateControl: React.FC<HoverStateControlProps> = ({
  children,
  showModeToggle = true,
  modePropKey = 'hoverMode',
  transitionPropKey = 'transitionDuration',
}) => {
  const [activeTab, setActiveTab] = useState<'normal' | 'hover'>('normal');

  const {
    actions: { setProp },
    hoverMode,
    transitionDuration,
  } = useNode((node) => ({
    hoverMode: node.data.props[modePropKey] || 'independent',
    transitionDuration: node.data.props[transitionPropKey] || 300,
  }));

  const getPropKey = (basePropKey: string): string => {
    if (activeTab === 'hover') {
      // Convert 'background' to 'hoverBackground', 'shadow' to 'hoverShadow', etc.
      return `hover${basePropKey.charAt(0).toUpperCase()}${basePropKey.slice(1)}`;
    }
    return basePropKey;
  };

  const contextValue: HoverStateContextType = {
    activeTab,
    hoverMode: hoverMode as 'group' | 'independent',
    getPropKey,
  };

  return (
    <Container>
      <TabsContainer>
        <Tab
          $active={activeTab === 'normal'}
          onClick={() => setActiveTab('normal')}
        >
          Normal
        </Tab>
        <Tab
          $active={activeTab === 'hover'}
          onClick={() => setActiveTab('hover')}
        >
          Hover
        </Tab>
      </TabsContainer>

      <Content>
        {showModeToggle && (
          <ModeToggle>
            <ModeButton
              $active={hoverMode === 'group'}
              onClick={() =>
                setProp((props: Record<string, unknown>) => {
                  props[modePropKey] = 'group';
                })
              }
            >
              Group Hover
            </ModeButton>
            <ModeButton
              $active={hoverMode === 'independent'}
              onClick={() =>
                setProp((props: Record<string, unknown>) => {
                  props[modePropKey] = 'independent';
                })
              }
            >
              Independent
            </ModeButton>
          </ModeToggle>
        )}

        {showModeToggle && (
          <InfoText>
            {hoverMode === 'group'
              ? 'Hover on parent triggers all child items'
              : 'Each item responds to its own hover'}
          </InfoText>
        )}

        <HoverStateContext.Provider value={contextValue}>
          {children}
        </HoverStateContext.Provider>

        <TransitionSection>
          <Label>Transition Duration</Label>
          <SliderContainer>
            <Slider
              type="range"
              min="100"
              max="1000"
              step="50"
              value={transitionDuration}
              onChange={(e) =>
                setProp((props: Record<string, unknown>) => {
                  props[transitionPropKey] = parseInt(e.target.value);
                })
              }
            />
            <SliderValue>{transitionDuration}ms</SliderValue>
          </SliderContainer>
        </TransitionSection>
      </Content>
    </Container>
  );
};

// Helper component to wrap any control and make it hover-aware
interface HoverAwarePropProps {
  basePropKey: string;
  children: (propKey: string) => React.ReactNode;
}

export const HoverAwareProp: React.FC<HoverAwarePropProps> = ({
  basePropKey,
  children,
}) => {
  const { getPropKey } = useHoverState();
  return <>{children(getPropKey(basePropKey))}</>;
};
