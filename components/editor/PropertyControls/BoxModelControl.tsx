'use client';

import React, { useState } from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';
import { Link, Unlink } from 'lucide-react';

const Container = styled.div`
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
`;

const BoxModelWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
`;

const MarginBox = styled.div`
  background: #fef3c7;
  border: 1px dashed #f59e0b;
  border-radius: 8px;
  padding: 16px;
  position: relative;
  width: 100%;
`;

const PaddingBox = styled.div`
  background: #dbeafe;
  border: 1px dashed #3b82f6;
  border-radius: 6px;
  padding: 16px;
  position: relative;
`;

const ContentBox = styled.div`
  background: #e0e7ff;
  border: 1px solid #6366f1;
  border-radius: 4px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: #4338ca;
  font-weight: 600;
`;

const SpacingInput = styled.input`
  width: 40px;
  height: 24px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  text-align: center;
  font-size: 11px;
  font-weight: 500;
  background: white;
  color: #374151;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
  }

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`;

const InputPosition = styled.div<{
  $position: 'top' | 'right' | 'bottom' | 'left';
}>`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;

  ${({ $position }) => {
    switch ($position) {
      case 'top':
        return 'top: -12px; left: 50%; transform: translateX(-50%);';
      case 'bottom':
        return 'bottom: -12px; left: 50%; transform: translateX(-50%);';
      case 'left':
        return 'left: -12px; top: 50%; transform: translateY(-50%);';
      case 'right':
        return 'right: -12px; top: 50%; transform: translateY(-50%);';
    }
  }}
`;

const Label = styled.div`
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: #64748b;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const LinkButton = styled.button<{ $linked: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: 1px solid ${({ $linked }) => ($linked ? '#3b82f6' : '#d1d5db')};
  border-radius: 4px;
  background: ${({ $linked }) => ($linked ? '#eff6ff' : 'white')};
  color: ${({ $linked }) => ($linked ? '#3b82f6' : '#9ca3af')};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
    color: #3b82f6;
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;

const Legend = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #e2e8f0;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 9px;
  color: #64748b;
`;

const LegendColor = styled.div<{ $color: string }>`
  width: 10px;
  height: 10px;
  border-radius: 2px;
  background: ${({ $color }) => $color};
`;

interface BoxModelControlProps {
  marginPropKey?: string;
  paddingPropKey?: string;
  showMargin?: boolean;
  showPadding?: boolean;
}

export const BoxModelControl: React.FC<BoxModelControlProps> = ({
  marginPropKey = 'margin',
  paddingPropKey = 'padding',
  showMargin = true,
  showPadding = true,
}) => {
  const [marginLinked, setMarginLinked] = useState(false);
  const [paddingLinked, setPaddingLinked] = useState(false);

  const {
    actions: { setProp },
    margin,
    padding,
  } = useNode((node) => ({
    margin: node.data.props[marginPropKey] || ['0', '0', '0', '0'],
    padding: node.data.props[paddingPropKey] || ['0', '0', '0', '0'],
  }));

  const handleMarginChange = (index: number, value: string) => {
    setProp((props: Record<string, unknown>) => {
      const newMargin = [
        ...((props[marginPropKey] as string[]) || ['0', '0', '0', '0']),
      ];
      if (marginLinked) {
        props[marginPropKey] = [value, value, value, value];
      } else {
        newMargin[index] = value;
        props[marginPropKey] = newMargin;
      }
    });
  };

  const handlePaddingChange = (index: number, value: string) => {
    setProp((props: Record<string, unknown>) => {
      const newPadding = [
        ...((props[paddingPropKey] as string[]) || ['0', '0', '0', '0']),
      ];
      if (paddingLinked) {
        props[paddingPropKey] = [value, value, value, value];
      } else {
        newPadding[index] = value;
        props[paddingPropKey] = newPadding;
      }
    });
  };

  return (
    <Container>
      {showMargin && (
        <Label>
          Margin
          <LinkButton
            $linked={marginLinked}
            onClick={() => setMarginLinked(!marginLinked)}
            title={marginLinked ? 'Unlink values' : 'Link values'}
          >
            {marginLinked ? <Link /> : <Unlink />}
          </LinkButton>
        </Label>
      )}

      <BoxModelWrapper>
        {showMargin ? (
          <MarginBox>
            <InputPosition $position="top">
              <SpacingInput
                type="number"
                value={margin[0] || '0'}
                onChange={(e) => handleMarginChange(0, e.target.value)}
              />
            </InputPosition>
            <InputPosition $position="right">
              <SpacingInput
                type="number"
                value={margin[1] || '0'}
                onChange={(e) => handleMarginChange(1, e.target.value)}
              />
            </InputPosition>
            <InputPosition $position="bottom">
              <SpacingInput
                type="number"
                value={margin[2] || '0'}
                onChange={(e) => handleMarginChange(2, e.target.value)}
              />
            </InputPosition>
            <InputPosition $position="left">
              <SpacingInput
                type="number"
                value={margin[3] || '0'}
                onChange={(e) => handleMarginChange(3, e.target.value)}
              />
            </InputPosition>

            {showPadding && (
              <>
                <Label style={{ marginTop: 8 }}>
                  Padding
                  <LinkButton
                    $linked={paddingLinked}
                    onClick={() => setPaddingLinked(!paddingLinked)}
                    title={paddingLinked ? 'Unlink values' : 'Link values'}
                  >
                    {paddingLinked ? <Link /> : <Unlink />}
                  </LinkButton>
                </Label>
                <PaddingBox>
                  <InputPosition $position="top">
                    <SpacingInput
                      type="number"
                      value={padding[0] || '0'}
                      onChange={(e) => handlePaddingChange(0, e.target.value)}
                    />
                  </InputPosition>
                  <InputPosition $position="right">
                    <SpacingInput
                      type="number"
                      value={padding[1] || '0'}
                      onChange={(e) => handlePaddingChange(1, e.target.value)}
                    />
                  </InputPosition>
                  <InputPosition $position="bottom">
                    <SpacingInput
                      type="number"
                      value={padding[2] || '0'}
                      onChange={(e) => handlePaddingChange(2, e.target.value)}
                    />
                  </InputPosition>
                  <InputPosition $position="left">
                    <SpacingInput
                      type="number"
                      value={padding[3] || '0'}
                      onChange={(e) => handlePaddingChange(3, e.target.value)}
                    />
                  </InputPosition>
                  <ContentBox>Content</ContentBox>
                </PaddingBox>
              </>
            )}
          </MarginBox>
        ) : showPadding ? (
          <>
            <Label>
              Padding
              <LinkButton
                $linked={paddingLinked}
                onClick={() => setPaddingLinked(!paddingLinked)}
                title={paddingLinked ? 'Unlink values' : 'Link values'}
              >
                {paddingLinked ? <Link /> : <Unlink />}
              </LinkButton>
            </Label>
            <PaddingBox>
              <InputPosition $position="top">
                <SpacingInput
                  type="number"
                  value={padding[0] || '0'}
                  onChange={(e) => handlePaddingChange(0, e.target.value)}
                />
              </InputPosition>
              <InputPosition $position="right">
                <SpacingInput
                  type="number"
                  value={padding[1] || '0'}
                  onChange={(e) => handlePaddingChange(1, e.target.value)}
                />
              </InputPosition>
              <InputPosition $position="bottom">
                <SpacingInput
                  type="number"
                  value={padding[2] || '0'}
                  onChange={(e) => handlePaddingChange(2, e.target.value)}
                />
              </InputPosition>
              <InputPosition $position="left">
                <SpacingInput
                  type="number"
                  value={padding[3] || '0'}
                  onChange={(e) => handlePaddingChange(3, e.target.value)}
                />
              </InputPosition>
              <ContentBox>Content</ContentBox>
            </PaddingBox>
          </>
        ) : null}
      </BoxModelWrapper>

      <Legend>
        {showMargin && (
          <LegendItem>
            <LegendColor $color="#fef3c7" />
            Margin
          </LegendItem>
        )}
        {showPadding && (
          <LegendItem>
            <LegendColor $color="#dbeafe" />
            Padding
          </LegendItem>
        )}
      </Legend>
    </Container>
  );
};
