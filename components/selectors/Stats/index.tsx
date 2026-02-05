'use client';

import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React, { useState, useCallback } from 'react';
import ContentEditable from 'react-contenteditable';
import { StatsSettings } from './StatsSettings';
import { Plus, Trash2, ChevronUp, ChevronDown } from 'lucide-react';

interface StatItem {
  id: string;
  number: string;
  label: string;
}

interface StatsProps {
  title: string;
  items: StatItem[];
  // Container styling
  backgroundColor: { r: number; g: number; b: number; a: number };
  padding: string;
  margin: string;
  // Card styling
  cardBackground: { r: number; g: number; b: number; a: number };
  cardBorderColor: { r: number; g: number; b: number; a: number };
  cardBorderRadius: number;
  cardPadding: number;
  gap: number;
  // Typography
  titleColor: { r: number; g: number; b: number; a: number };
  titleFontSize: number;
  numberColor: { r: number; g: number; b: number; a: number };
  numberFontSize: number;
  labelColor: { r: number; g: number; b: number; a: number };
  labelFontSize: number;
  // Hover states
  hoverMode: 'group' | 'independent';
  hoverBackground: { r: number; g: number; b: number; a: number };
  hoverBorderColor: { r: number; g: number; b: number; a: number };
  hoverShadow: number;
  hoverScale: number;
  transitionDuration: number;
}

const defaultProps: StatsProps = {
  title: 'Our Stats',
  items: [
    { id: 'stat-1', number: '100+', label: 'Projects Completed' },
    { id: 'stat-2', number: '50+', label: 'Happy Clients' },
    { id: 'stat-3', number: '10+', label: 'Years Experience' },
    { id: 'stat-4', number: '24/7', label: 'Support Available' },
  ],
  backgroundColor: { r: 255, g: 255, b: 255, a: 1 },
  padding: '48px 32px',
  margin: '0 0 32px 0',
  cardBackground: { r: 249, g: 250, b: 251, a: 1 },
  cardBorderColor: { r: 229, g: 231, b: 235, a: 1 },
  cardBorderRadius: 12,
  cardPadding: 24,
  gap: 24,
  titleColor: { r: 17, g: 24, b: 39, a: 1 },
  titleFontSize: 28,
  numberColor: { r: 59, g: 130, b: 246, a: 1 },
  numberFontSize: 36,
  labelColor: { r: 107, g: 114, b: 128, a: 1 },
  labelFontSize: 14,
  hoverMode: 'independent',
  hoverBackground: { r: 243, g: 244, b: 246, a: 1 },
  hoverBorderColor: { r: 59, g: 130, b: 246, a: 1 },
  hoverShadow: 8,
  hoverScale: 1.02,
  transitionDuration: 300,
};

const rgba = (c?: { r: number; g: number; b: number; a: number }) =>
  c ? `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` : undefined;

export const Stats: UserComponent<Partial<StatsProps>> = (props) => {
  const {
    connectors: { connect, drag },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isContainerHovered, setIsContainerHovered] = useState(false);

  const {
    title,
    items,
    backgroundColor,
    padding,
    margin,
    cardBackground,
    cardBorderColor,
    cardBorderRadius,
    cardPadding,
    gap,
    titleColor,
    titleFontSize,
    numberColor,
    numberFontSize,
    labelColor,
    labelFontSize,
    hoverMode,
    hoverBackground,
    hoverBorderColor,
    hoverShadow,
    hoverScale,
    transitionDuration,
  } = { ...defaultProps, ...props };

  const addItem = useCallback(
    (afterId: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as StatItem[]) || [])];
        const idx = currentItems.findIndex((item) => item.id === afterId);
        const newItem: StatItem = {
          id: `stat-${Date.now()}`,
          number: '0+',
          label: 'New Stat',
        };
        currentItems.splice(idx + 1, 0, newItem);
        p.items = currentItems;
      });
    },
    [setProp],
  );

  const removeItem = useCallback(
    (id: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = (p.items as StatItem[]) || [];
        if (currentItems.length <= 1) return;
        p.items = currentItems.filter((item) => item.id !== id);
      });
    },
    [setProp],
  );

  const moveItem = useCallback(
    (id: string, direction: -1 | 1) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as StatItem[]) || [])];
        const idx = currentItems.findIndex((item) => item.id === id);
        const newIdx = idx + direction;
        if (newIdx < 0 || newIdx >= currentItems.length) return;
        const [movedItem] = currentItems.splice(idx, 1);
        currentItems.splice(newIdx, 0, movedItem);
        p.items = currentItems;
      });
    },
    [setProp],
  );

  const updateItemField = useCallback(
    (id: string, field: 'number' | 'label', value: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as StatItem[]) || [])];
        const idx = currentItems.findIndex((item) => item.id === id);
        if (idx !== -1) {
          currentItems[idx] = { ...currentItems[idx], [field]: value };
          p.items = currentItems;
        }
      }, 300);
    },
    [setProp],
  );

  const isItemHovered = (itemId: string) => {
    if (hoverMode === 'group') return isContainerHovered;
    return hoveredItem === itemId;
  };

  const getCardStyle = (itemId: string): React.CSSProperties => {
    const hovered = isItemHovered(itemId);
    return {
      background: hovered ? rgba(hoverBackground) : rgba(cardBackground),
      border: `1px solid ${hovered ? rgba(hoverBorderColor) : rgba(cardBorderColor)}`,
      borderRadius: cardBorderRadius,
      padding: cardPadding,
      textAlign: 'center',
      transition: `all ${transitionDuration}ms ease`,
      boxShadow:
        hovered && hoverShadow > 0
          ? `0 ${hoverShadow}px ${hoverShadow * 2}px rgba(0,0,0,0.1)`
          : 'none',
      transform: hovered ? `scale(${hoverScale})` : 'scale(1)',
      position: 'relative',
    };
  };

  const containerStyle: React.CSSProperties = {
    background: rgba(backgroundColor),
    padding,
    margin,
  };

  const titleStyle: React.CSSProperties = {
    color: rgba(titleColor),
    fontSize: titleFontSize,
    fontWeight: 700,
    marginBottom: 32,
    textAlign: 'center',
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap,
  };

  const controlBtnStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 22,
    height: 22,
    border: 'none',
    borderRadius: 4,
    background: '#f1f5f9',
    color: '#64748b',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  };

  return (
    <div
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      style={containerStyle}
      onMouseEnter={() => setIsContainerHovered(true)}
      onMouseLeave={() => setIsContainerHovered(false)}
    >
      <ContentEditable
        html={title}
        disabled={!enabled}
        tagName="h2"
        onChange={(e) => {
          setProp((p: Record<string, unknown>) => {
            p.title = e.target.value;
          }, 300);
        }}
        style={titleStyle}
      />

      <div style={gridStyle}>
        {items.map((item, idx) => (
          <div
            key={item.id}
            style={getCardStyle(item.id) as React.CSSProperties}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {enabled && (
              <div
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  display: 'flex',
                  gap: 4,
                  opacity: hoveredItem === item.id ? 1 : 0,
                  transition: 'opacity 0.15s ease',
                }}
              >
                <button
                  style={controlBtnStyle}
                  onClick={() => moveItem(item.id, -1)}
                  disabled={idx === 0}
                  title="Move left"
                >
                  <ChevronUp
                    size={12}
                    style={{ transform: 'rotate(-90deg)' }}
                  />
                </button>
                <button
                  style={controlBtnStyle}
                  onClick={() => moveItem(item.id, 1)}
                  disabled={idx === items.length - 1}
                  title="Move right"
                >
                  <ChevronDown
                    size={12}
                    style={{ transform: 'rotate(-90deg)' }}
                  />
                </button>
                <button
                  style={controlBtnStyle}
                  onClick={() => addItem(item.id)}
                  title="Add stat"
                >
                  <Plus size={12} />
                </button>
                <button
                  style={{
                    ...controlBtnStyle,
                    background: '#fef2f2',
                    color: '#ef4444',
                  }}
                  onClick={() => removeItem(item.id)}
                  disabled={items.length <= 1}
                  title="Delete stat"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            )}

            <ContentEditable
              html={item.number}
              disabled={!enabled}
              tagName="div"
              onChange={(e) =>
                updateItemField(item.id, 'number', e.target.value)
              }
              style={{
                color: rgba(numberColor),
                fontSize: numberFontSize,
                fontWeight: 700,
                marginBottom: 8,
              }}
            />
            <ContentEditable
              html={item.label}
              disabled={!enabled}
              tagName="div"
              onChange={(e) =>
                updateItemField(item.id, 'label', e.target.value)
              }
              style={{
                color: rgba(labelColor),
                fontSize: labelFontSize,
                fontWeight: 500,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

Stats.craft = {
  displayName: 'Stats Section',
  props: defaultProps,
  related: {
    toolbar: StatsSettings,
  },
};
