'use client';

import React, { useState, useCallback } from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';
import {
  Image as ImageLucide,
  Palette,
  Blend,
  Plus,
  Trash2,
} from 'lucide-react';

const Container = styled.div`
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
  padding: 4px;
  background: #e2e8f0;
  border-radius: 6px;
`;

const Tab = styled.button<{ $active: boolean }>`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 12px;
  border: none;
  border-radius: 4px;
  background: ${({ $active }) => ($active ? 'white' : 'transparent')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#64748b')};
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: ${({ $active }) =>
    $active ? '0 1px 2px rgba(0,0,0,0.1)' : 'none'};

  &:hover {
    color: #3b82f6;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const ColorSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ColorPreview = styled.div<{ $color: string }>`
  width: 100%;
  height: 48px;
  border-radius: 6px;
  background: ${({ $color }) => $color};
  border: 1px solid #e2e8f0;
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='8' height='8' fill='%23ccc'/%3E%3Crect x='8' y='8' width='8' height='8' fill='%23ccc'/%3E%3C/svg%3E");
    background-size: 16px 16px;
    z-index: 0;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({ $color }) => $color};
    z-index: 1;
  }
`;

const ColorInputRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 8px;
`;

const ColorInputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ColorLabel = styled.label`
  font-size: 9px;
  font-weight: 600;
  text-transform: uppercase;
  color: #64748b;
  text-align: center;
`;

const ColorInput = styled.input`
  width: 100%;
  height: 32px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  text-align: center;
  font-size: 11px;
  font-weight: 500;
  background: white;
  color: #374151;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

const HexInput = styled.input`
  width: 100%;
  height: 32px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  text-align: center;
  font-size: 11px;
  font-weight: 500;
  background: white;
  color: #374151;
  font-family: monospace;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

const SwatchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 4px;
  margin-top: 8px;
`;

const Swatch = styled.button<{ $color: string; $active: boolean }>`
  width: 100%;
  aspect-ratio: 1;
  border: 2px solid ${({ $active }) => ($active ? '#3b82f6' : 'transparent')};
  border-radius: 4px;
  background: ${({ $color }) => $color};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

const ImageSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ImagePreview = styled.div<{ $url?: string }>`
  width: 100%;
  height: 80px;
  border-radius: 6px;
  background: ${({ $url }) => ($url ? `url(${$url})` : '#e2e8f0')};
  background-size: cover;
  background-position: center;
  border: 1px dashed #d1d5db;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  font-size: 11px;
  cursor: pointer;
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
  height: 32px;
  padding: 0 10px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-size: 11px;
  background: white;
  color: #374151;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

const Select = styled.select`
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-size: 11px;
  background: white;
  color: #374151;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

const SelectRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;

const SWATCHES = [
  '#000000',
  '#333333',
  '#666666',
  '#999999',
  '#cccccc',
  '#ffffff',
  '#f43f5e',
  '#ef4444',
  '#f97316',
  '#f59e0b',
  '#eab308',
  '#84cc16',
  '#22c55e',
  '#10b981',
  '#14b8a6',
  '#06b6d4',
  '#0ea5e9',
  '#3b82f6',
  '#6366f1',
  '#8b5cf6',
  '#a855f7',
  '#d946ef',
  '#ec4899',
  '#f472b6',
];

// Gradient-specific styled components
const GradientSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const GradientPreview = styled.div<{ $gradient: string }>`
  width: 100%;
  height: 48px;
  border-radius: 6px;
  background: ${({ $gradient }) => $gradient};
  border: 1px solid #e2e8f0;
`;

const TypeSelector = styled.div`
  display: flex;
  gap: 4px;
  padding: 4px;
  background: #e2e8f0;
  border-radius: 6px;
`;

const TypeButton = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border: none;
  border-radius: 4px;
  background: ${({ $active }) => ($active ? 'white' : 'transparent')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#64748b')};
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    color: #3b82f6;
  }
`;

const AngleControl = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const AngleSlider = styled.input`
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: #e2e8f0;
  -webkit-appearance: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }
`;

const AngleValue = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: #374151;
  min-width: 40px;
  text-align: right;
`;

const StopsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StopRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
`;

const StopColorPreview = styled.button<{ $color: string }>`
  width: 32px;
  height: 32px;
  border-radius: 4px;
  border: 2px solid #e2e8f0;
  background: ${({ $color }) => $color};
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='8' height='8' viewBox='0 0 8 8' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='4' height='4' fill='%23ccc'/%3E%3Crect x='4' y='4' width='4' height='4' fill='%23ccc'/%3E%3C/svg%3E");
    background-size: 8px 8px;
    z-index: 0;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({ $color }) => $color};
    z-index: 1;
  }

  &:hover {
    border-color: #3b82f6;
  }
`;

const StopPosition = styled.input`
  width: 50px;
  height: 28px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  text-align: center;
  font-size: 11px;
  font-weight: 500;
  background: white;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

const StopDeleteBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 4px;
  background: #fef2f2;
  color: #ef4444;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: #fee2e2;
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;

const AddStopBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 8px;
  border: 2px dashed #e2e8f0;
  border-radius: 6px;
  background: transparent;
  color: #64748b;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
    color: #3b82f6;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;

const StopColorPicker = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 100;
  margin-top: 8px;
  padding: 12px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  border: 1px solid #e2e8f0;
`;

const RadialPositionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
`;

const PositionButton = styled.button<{ $active: boolean }>`
  padding: 8px;
  border: 1px solid ${({ $active }) => ($active ? '#3b82f6' : '#e2e8f0')};
  border-radius: 4px;
  background: ${({ $active }) => ($active ? '#eff6ff' : 'white')};
  color: ${({ $active }) => ($active ? '#3b82f6' : '#64748b')};
  font-size: 9px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
  }
`;

// Gradient types
interface GradientStop {
  id: string;
  color: { r: number; g: number; b: number; a: number };
  position: number;
}

interface GradientConfig {
  type: 'linear' | 'radial';
  angle: number;
  radialShape: 'circle' | 'ellipse';
  radialPosition: string;
  stops: GradientStop[];
}

interface BackgroundControlProps {
  colorPropKey?: string;
  imagePropKey?: string;
  imageSizePropKey?: string;
  imagePositionPropKey?: string;
  imageRepeatPropKey?: string;
  gradientPropKey?: string;
  showGradient?: boolean;
}

// Helper to generate CSS gradient string
const generateGradientCSS = (config: GradientConfig): string => {
  if (!config || !config.stops || config.stops.length < 2) {
    return 'linear-gradient(90deg, #ffffff 0%, #000000 100%)';
  }

  const sortedStops = [...config.stops].sort((a, b) => a.position - b.position);
  const stopsStr = sortedStops
    .map(
      (s) =>
        `rgba(${s.color.r},${s.color.g},${s.color.b},${s.color.a}) ${s.position}%`,
    )
    .join(', ');

  if (config.type === 'linear') {
    return `linear-gradient(${config.angle}deg, ${stopsStr})`;
  }
  return `radial-gradient(${config.radialShape} at ${config.radialPosition}, ${stopsStr})`;
};

const defaultGradient: GradientConfig = {
  type: 'linear',
  angle: 90,
  radialShape: 'circle',
  radialPosition: 'center',
  stops: [
    { id: 'stop-1', color: { r: 59, g: 130, b: 246, a: 1 }, position: 0 },
    { id: 'stop-2', color: { r: 147, g: 51, b: 234, a: 1 }, position: 100 },
  ],
};

export const BackgroundControl: React.FC<BackgroundControlProps> = ({
  colorPropKey = 'background',
  imagePropKey = 'backgroundImageUrl',
  imageSizePropKey = 'backgroundImageSize',
  imagePositionPropKey = 'backgroundImagePosition',
  imageRepeatPropKey = 'backgroundImageRepeat',
  gradientPropKey = 'backgroundGradient',
  showGradient = true,
}) => {
  const [activeTab, setActiveTab] = useState<'color' | 'gradient' | 'image'>(
    'color',
  );
  const [activeStopId, setActiveStopId] = useState<string | null>(null);

  const {
    actions: { setProp },
    color,
    imageUrl,
    imageSize,
    imagePosition,
    imageRepeat,
    gradient,
  } = useNode((node) => ({
    color: node.data.props[colorPropKey] || { r: 255, g: 255, b: 255, a: 1 },
    imageUrl: node.data.props[imagePropKey] || '',
    imageSize: node.data.props[imageSizePropKey] || 'cover',
    imagePosition: node.data.props[imagePositionPropKey] || 'center',
    imageRepeat: node.data.props[imageRepeatPropKey] || 'no-repeat',
    gradient: node.data.props[gradientPropKey] || defaultGradient,
  }));

  const rgbaString = `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;
  const gradientCSS = generateGradientCSS(gradient as GradientConfig);

  const rgbToHex = (r: number, g: number, b: number) => {
    return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };

  const handleColorChange = (key: 'r' | 'g' | 'b' | 'a', value: string) => {
    const numValue = key === 'a' ? parseFloat(value) : parseInt(value);
    setProp((props: Record<string, unknown>) => {
      const currentColor = (props[colorPropKey] as Record<string, number>) || {
        r: 255,
        g: 255,
        b: 255,
        a: 1,
      };
      props[colorPropKey] = { ...currentColor, [key]: numValue };
    });
  };

  const handleHexChange = (hex: string) => {
    const rgb = hexToRgb(hex);
    if (rgb) {
      setProp((props: Record<string, unknown>) => {
        const currentColor = (props[colorPropKey] as Record<
          string,
          number
        >) || { r: 255, g: 255, b: 255, a: 1 };
        props[colorPropKey] = { ...rgb, a: currentColor.a };
      });
    }
  };

  const handleSwatchClick = (swatchColor: string) => {
    const rgb = hexToRgb(swatchColor);
    if (rgb) {
      setProp((props: Record<string, unknown>) => {
        const currentColor = (props[colorPropKey] as Record<
          string,
          number
        >) || { r: 255, g: 255, b: 255, a: 1 };
        props[colorPropKey] = { ...rgb, a: currentColor.a };
      });
    }
  };

  // Gradient handlers
  const updateGradient = useCallback(
    (updates: Partial<GradientConfig>) => {
      setProp((props: Record<string, unknown>) => {
        const currentGradient =
          (props[gradientPropKey] as GradientConfig) || defaultGradient;
        props[gradientPropKey] = { ...currentGradient, ...updates };
      });
    },
    [gradientPropKey, setProp],
  );

  const addGradientStop = useCallback(() => {
    const currentGradient = (gradient as GradientConfig) || defaultGradient;
    if (currentGradient.stops.length >= 6) return;

    const sortedStops = [...currentGradient.stops].sort(
      (a, b) => a.position - b.position,
    );
    let newPosition = 50;

    // Find a gap to insert the new stop
    if (sortedStops.length >= 2) {
      let maxGap = 0;
      let gapStart = 0;
      for (let i = 0; i < sortedStops.length - 1; i++) {
        const gap = sortedStops[i + 1].position - sortedStops[i].position;
        if (gap > maxGap) {
          maxGap = gap;
          gapStart = sortedStops[i].position;
        }
      }
      newPosition = Math.round(gapStart + maxGap / 2);
    }

    const newStop: GradientStop = {
      id: `stop-${Date.now()}`,
      color: { r: 128, g: 128, b: 128, a: 1 },
      position: newPosition,
    };

    updateGradient({ stops: [...currentGradient.stops, newStop] });
  }, [gradient, updateGradient]);

  const removeGradientStop = useCallback(
    (stopId: string) => {
      const currentGradient = (gradient as GradientConfig) || defaultGradient;
      if (currentGradient.stops.length <= 2) return;

      updateGradient({
        stops: currentGradient.stops.filter((s) => s.id !== stopId),
      });
      if (activeStopId === stopId) setActiveStopId(null);
    },
    [gradient, updateGradient, activeStopId],
  );

  const updateGradientStop = useCallback(
    (stopId: string, updates: Partial<GradientStop>) => {
      const currentGradient = (gradient as GradientConfig) || defaultGradient;
      const newStops = currentGradient.stops.map((s) =>
        s.id === stopId ? { ...s, ...updates } : s,
      );
      updateGradient({ stops: newStops });
    },
    [gradient, updateGradient],
  );

  const updateStopColor = useCallback(
    (stopId: string, key: 'r' | 'g' | 'b' | 'a', value: number) => {
      const currentGradient = (gradient as GradientConfig) || defaultGradient;
      const stop = currentGradient.stops.find((s) => s.id === stopId);
      if (!stop) return;
      updateGradientStop(stopId, { color: { ...stop.color, [key]: value } });
    },
    [gradient, updateGradientStop],
  );

  const RADIAL_POSITIONS = [
    'top left',
    'top',
    'top right',
    'left',
    'center',
    'right',
    'bottom left',
    'bottom',
    'bottom right',
  ];

  return (
    <Container>
      <TabsContainer>
        <Tab
          $active={activeTab === 'color'}
          onClick={() => setActiveTab('color')}
        >
          <Palette /> Color
        </Tab>
        {showGradient && (
          <Tab
            $active={activeTab === 'gradient'}
            onClick={() => setActiveTab('gradient')}
          >
            <Blend /> Gradient
          </Tab>
        )}
        <Tab
          $active={activeTab === 'image'}
          onClick={() => setActiveTab('image')}
        >
          <ImageLucide /> Image
        </Tab>
      </TabsContainer>

      {activeTab === 'color' && (
        <ColorSection>
          <ColorPreview $color={rgbaString} />

          <InputGroup>
            <Label>Hex Color</Label>
            <HexInput
              value={rgbToHex(color.r, color.g, color.b)}
              onChange={(e) => handleHexChange(e.target.value)}
              placeholder="#ffffff"
            />
          </InputGroup>

          <ColorInputRow>
            <ColorInputGroup>
              <ColorLabel>R</ColorLabel>
              <ColorInput
                type="number"
                min="0"
                max="255"
                value={color.r}
                onChange={(e) => handleColorChange('r', e.target.value)}
              />
            </ColorInputGroup>
            <ColorInputGroup>
              <ColorLabel>G</ColorLabel>
              <ColorInput
                type="number"
                min="0"
                max="255"
                value={color.g}
                onChange={(e) => handleColorChange('g', e.target.value)}
              />
            </ColorInputGroup>
            <ColorInputGroup>
              <ColorLabel>B</ColorLabel>
              <ColorInput
                type="number"
                min="0"
                max="255"
                value={color.b}
                onChange={(e) => handleColorChange('b', e.target.value)}
              />
            </ColorInputGroup>
            <ColorInputGroup>
              <ColorLabel>A</ColorLabel>
              <ColorInput
                type="number"
                min="0"
                max="1"
                step="0.1"
                value={color.a}
                onChange={(e) => handleColorChange('a', e.target.value)}
              />
            </ColorInputGroup>
          </ColorInputRow>

          <SwatchGrid>
            {SWATCHES.map((swatch) => (
              <Swatch
                key={swatch}
                $color={swatch}
                $active={
                  rgbToHex(color.r, color.g, color.b).toLowerCase() ===
                  swatch.toLowerCase()
                }
                onClick={() => handleSwatchClick(swatch)}
              />
            ))}
          </SwatchGrid>
        </ColorSection>
      )}

      {activeTab === 'image' && (
        <ImageSection>
          <ImagePreview $url={imageUrl}>
            {!imageUrl && 'Click to add image URL'}
          </ImagePreview>

          <InputGroup>
            <Label>Image URL</Label>
            <Input
              value={imageUrl}
              onChange={(e) =>
                setProp(
                  (props: Record<string, unknown>) =>
                    (props[imagePropKey] = e.target.value),
                )
              }
              placeholder="https://example.com/image.jpg"
            />
          </InputGroup>

          <SelectRow>
            <InputGroup>
              <Label>Size</Label>
              <Select
                value={imageSize}
                onChange={(e) =>
                  setProp(
                    (props: Record<string, unknown>) =>
                      (props[imageSizePropKey] = e.target.value),
                  )
                }
              >
                <option value="cover">Cover</option>
                <option value="contain">Contain</option>
                <option value="auto">Auto</option>
              </Select>
            </InputGroup>
            <InputGroup>
              <Label>Position</Label>
              <Select
                value={imagePosition}
                onChange={(e) =>
                  setProp(
                    (props: Record<string, unknown>) =>
                      (props[imagePositionPropKey] = e.target.value),
                  )
                }
              >
                <option value="center">Center</option>
                <option value="top">Top</option>
                <option value="bottom">Bottom</option>
                <option value="left">Left</option>
                <option value="right">Right</option>
              </Select>
            </InputGroup>
          </SelectRow>

          <InputGroup>
            <Label>Repeat</Label>
            <Select
              value={imageRepeat}
              onChange={(e) =>
                setProp(
                  (props: Record<string, unknown>) =>
                    (props[imageRepeatPropKey] = e.target.value),
                )
              }
            >
              <option value="no-repeat">No Repeat</option>
              <option value="repeat">Repeat</option>
              <option value="repeat-x">Repeat X</option>
              <option value="repeat-y">Repeat Y</option>
            </Select>
          </InputGroup>
        </ImageSection>
      )}

      {activeTab === 'gradient' && (
        <GradientSection>
          <GradientPreview $gradient={gradientCSS} />

          <InputGroup>
            <Label>Gradient Type</Label>
            <TypeSelector>
              <TypeButton
                $active={(gradient as GradientConfig).type === 'linear'}
                onClick={() => updateGradient({ type: 'linear' })}
              >
                Linear
              </TypeButton>
              <TypeButton
                $active={(gradient as GradientConfig).type === 'radial'}
                onClick={() => updateGradient({ type: 'radial' })}
              >
                Radial
              </TypeButton>
            </TypeSelector>
          </InputGroup>

          {(gradient as GradientConfig).type === 'linear' && (
            <InputGroup>
              <Label>Angle</Label>
              <AngleControl>
                <AngleSlider
                  type="range"
                  min="0"
                  max="360"
                  value={(gradient as GradientConfig).angle}
                  onChange={(e) =>
                    updateGradient({ angle: parseInt(e.target.value) })
                  }
                />
                <AngleValue>{(gradient as GradientConfig).angle}°</AngleValue>
              </AngleControl>
            </InputGroup>
          )}

          {(gradient as GradientConfig).type === 'radial' && (
            <>
              <InputGroup>
                <Label>Shape</Label>
                <TypeSelector>
                  <TypeButton
                    $active={
                      (gradient as GradientConfig).radialShape === 'circle'
                    }
                    onClick={() => updateGradient({ radialShape: 'circle' })}
                  >
                    Circle
                  </TypeButton>
                  <TypeButton
                    $active={
                      (gradient as GradientConfig).radialShape === 'ellipse'
                    }
                    onClick={() => updateGradient({ radialShape: 'ellipse' })}
                  >
                    Ellipse
                  </TypeButton>
                </TypeSelector>
              </InputGroup>

              <InputGroup>
                <Label>Position</Label>
                <RadialPositionGrid>
                  {RADIAL_POSITIONS.map((pos) => (
                    <PositionButton
                      key={pos}
                      $active={
                        (gradient as GradientConfig).radialPosition === pos
                      }
                      onClick={() => updateGradient({ radialPosition: pos })}
                    >
                      {pos.replace(' ', '\n')}
                    </PositionButton>
                  ))}
                </RadialPositionGrid>
              </InputGroup>
            </>
          )}

          <InputGroup>
            <Label>
              Color Stops ({(gradient as GradientConfig).stops.length}/6)
            </Label>
            <StopsContainer>
              {(gradient as GradientConfig).stops
                .sort((a, b) => a.position - b.position)
                .map((stop) => (
                  <StopRow key={stop.id}>
                    <div style={{ position: 'relative' }}>
                      <StopColorPreview
                        $color={`rgba(${stop.color.r},${stop.color.g},${stop.color.b},${stop.color.a})`}
                        onClick={() =>
                          setActiveStopId(
                            activeStopId === stop.id ? null : stop.id,
                          )
                        }
                      />
                      {activeStopId === stop.id && (
                        <StopColorPicker onClick={(e) => e.stopPropagation()}>
                          <ColorInputRow>
                            <ColorInputGroup>
                              <ColorLabel>R</ColorLabel>
                              <ColorInput
                                type="number"
                                min="0"
                                max="255"
                                value={stop.color.r}
                                onChange={(e) =>
                                  updateStopColor(
                                    stop.id,
                                    'r',
                                    parseInt(e.target.value),
                                  )
                                }
                              />
                            </ColorInputGroup>
                            <ColorInputGroup>
                              <ColorLabel>G</ColorLabel>
                              <ColorInput
                                type="number"
                                min="0"
                                max="255"
                                value={stop.color.g}
                                onChange={(e) =>
                                  updateStopColor(
                                    stop.id,
                                    'g',
                                    parseInt(e.target.value),
                                  )
                                }
                              />
                            </ColorInputGroup>
                            <ColorInputGroup>
                              <ColorLabel>B</ColorLabel>
                              <ColorInput
                                type="number"
                                min="0"
                                max="255"
                                value={stop.color.b}
                                onChange={(e) =>
                                  updateStopColor(
                                    stop.id,
                                    'b',
                                    parseInt(e.target.value),
                                  )
                                }
                              />
                            </ColorInputGroup>
                            <ColorInputGroup>
                              <ColorLabel>A</ColorLabel>
                              <ColorInput
                                type="number"
                                min="0"
                                max="1"
                                step="0.1"
                                value={stop.color.a}
                                onChange={(e) =>
                                  updateStopColor(
                                    stop.id,
                                    'a',
                                    parseFloat(e.target.value),
                                  )
                                }
                              />
                            </ColorInputGroup>
                          </ColorInputRow>
                          <SwatchGrid style={{ marginTop: '8px' }}>
                            {SWATCHES.slice(0, 16).map((swatch) => (
                              <Swatch
                                key={swatch}
                                $color={swatch}
                                $active={false}
                                onClick={() => {
                                  const rgb = hexToRgb(swatch);
                                  if (rgb) {
                                    updateGradientStop(stop.id, {
                                      color: { ...rgb, a: stop.color.a },
                                    });
                                  }
                                }}
                              />
                            ))}
                          </SwatchGrid>
                        </StopColorPicker>
                      )}
                    </div>
                    <StopPosition
                      type="number"
                      min="0"
                      max="100"
                      value={stop.position}
                      onChange={(e) =>
                        updateGradientStop(stop.id, {
                          position: parseInt(e.target.value) || 0,
                        })
                      }
                    />
                    <span style={{ fontSize: '10px', color: '#94a3b8' }}>
                      %
                    </span>
                    <StopDeleteBtn
                      onClick={() => removeGradientStop(stop.id)}
                      disabled={(gradient as GradientConfig).stops.length <= 2}
                    >
                      <Trash2 />
                    </StopDeleteBtn>
                  </StopRow>
                ))}

              <AddStopBtn
                onClick={addGradientStop}
                disabled={(gradient as GradientConfig).stops.length >= 6}
              >
                <Plus /> Add Color Stop
              </AddStopBtn>
            </StopsContainer>
          </InputGroup>
        </GradientSection>
      )}
    </Container>
  );
};
