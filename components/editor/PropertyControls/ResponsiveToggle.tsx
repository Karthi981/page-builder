'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';
import { Monitor, Tablet, Smartphone } from 'lucide-react';
import { useResponsive, Breakpoint, BREAKPOINTS } from '../ResponsiveContext';

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  background: #f1f5f9;
  border-radius: 6px;
`;

const BreakpointButton = styled.button<{
  $active: boolean;
  $hasValue: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 4px;
  background: ${({ $active }) => ($active ? 'white' : 'transparent')};
  color: ${({ $active, $hasValue }) =>
    $active ? '#3b82f6' : $hasValue ? '#10b981' : '#94a3b8'};
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;
  box-shadow: ${({ $active }) =>
    $active ? '0 1px 2px rgba(0,0,0,0.1)' : 'none'};

  &:hover {
    background: ${({ $active }) => ($active ? 'white' : '#e2e8f0')};
    color: #3b82f6;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const OverrideDot = styled.div`
  position: absolute;
  top: 2px;
  right: 2px;
  width: 6px;
  height: 6px;
  background: #10b981;
  border-radius: 50%;
`;

interface ResponsiveToggleProps {
  propKey: string;
  onChange?: (breakpoint: Breakpoint) => void;
}

export const ResponsiveToggle: React.FC<ResponsiveToggleProps> = ({
  propKey,
  onChange,
}) => {
  const { currentBreakpoint, setBreakpoint } = useResponsive();

  const { propValue } = useNode((node) => ({
    propValue: node.data.props[propKey],
  }));

  const hasValue = (bp: Breakpoint): boolean => {
    if (!propValue || typeof propValue !== 'object') return bp === 'desktop';
    if (!('desktop' in propValue)) return bp === 'desktop';

    switch (bp) {
      case 'mobile':
        return propValue.mobile !== undefined;
      case 'tablet':
        return propValue.tablet !== undefined;
      case 'desktop':
        return true;
    }
  };

  const handleClick = (bp: Breakpoint) => {
    setBreakpoint(bp);
    onChange?.(bp);
  };

  const breakpoints: { key: Breakpoint; icon: React.ReactNode }[] = [
    { key: 'desktop', icon: <Monitor /> },
    { key: 'tablet', icon: <Tablet /> },
    { key: 'mobile', icon: <Smartphone /> },
  ];

  return (
    <Container>
      {breakpoints.map(({ key, icon }) => (
        <BreakpointButton
          key={key}
          $active={currentBreakpoint === key}
          $hasValue={hasValue(key)}
          onClick={() => handleClick(key)}
          title={`${BREAKPOINTS[key].label}${hasValue(key) ? ' (has custom value)' : ''}`}
        >
          {icon}
          {hasValue(key) && key !== 'desktop' && currentBreakpoint !== key && (
            <OverrideDot />
          )}
        </BreakpointButton>
      ))}
    </Container>
  );
};

// Inline responsive toggle for property labels
const InlineContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const Label = styled.span`
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: #64748b;
`;

const MiniToggle = styled.div`
  display: flex;
  gap: 2px;
`;

const MiniButton = styled.button<{ $active: boolean; $hasValue: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 1px solid ${({ $active }) => ($active ? '#3b82f6' : 'transparent')};
  border-radius: 3px;
  background: ${({ $active }) => ($active ? '#eff6ff' : 'transparent')};
  color: ${({ $active, $hasValue }) =>
    $active ? '#3b82f6' : $hasValue ? '#10b981' : '#cbd5e1'};
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;

  &:hover {
    color: #3b82f6;
    border-color: #3b82f6;
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;

interface ResponsiveLabelProps {
  label: string;
  propKey: string;
}

export const ResponsiveLabel: React.FC<ResponsiveLabelProps> = ({
  label,
  propKey,
}) => {
  const { currentBreakpoint, setBreakpoint } = useResponsive();

  const { propValue } = useNode((node) => ({
    propValue: node.data.props[propKey],
  }));

  const hasValue = (bp: Breakpoint): boolean => {
    if (!propValue || typeof propValue !== 'object') return bp === 'desktop';
    if (!('desktop' in propValue)) return bp === 'desktop';

    switch (bp) {
      case 'mobile':
        return propValue.mobile !== undefined;
      case 'tablet':
        return propValue.tablet !== undefined;
      case 'desktop':
        return true;
    }
  };

  const breakpoints: { key: Breakpoint; icon: React.ReactNode }[] = [
    { key: 'desktop', icon: <Monitor /> },
    { key: 'tablet', icon: <Tablet /> },
    { key: 'mobile', icon: <Smartphone /> },
  ];

  return (
    <InlineContainer>
      <Label>{label}</Label>
      <MiniToggle>
        {breakpoints.map(({ key, icon }) => (
          <MiniButton
            key={key}
            $active={currentBreakpoint === key}
            $hasValue={hasValue(key)}
            onClick={() => setBreakpoint(key)}
            title={BREAKPOINTS[key].label}
          >
            {icon}
          </MiniButton>
        ))}
      </MiniToggle>
    </InlineContainer>
  );
};
