'use client';

import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React, { useState, useCallback } from 'react';
import ContentEditable from 'react-contenteditable';
import { TestimonialsSettings } from './TestimonialsSettings';
import { Plus, Trash2, ChevronUp, ChevronDown, User } from 'lucide-react';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatarUrl: string;
}

interface TestimonialsProps {
  title: string;
  items: Testimonial[];
  // Container styling
  backgroundColor: { r: number; g: number; b: number; a: number };
  backgroundImageUrl: string;
  padding: string;
  margin: string;
  // Card styling
  cardBackground: { r: number; g: number; b: number; a: number };
  cardBorderColor: { r: number; g: number; b: number; a: number };
  cardBorderRadius: number;
  cardPadding: number;
  cardShadow: number;
  gap: number;
  // Typography
  titleColor: { r: number; g: number; b: number; a: number };
  titleFontSize: number;
  quoteColor: { r: number; g: number; b: number; a: number };
  quoteFontSize: number;
  authorColor: { r: number; g: number; b: number; a: number };
  authorFontSize: number;
  roleColor: { r: number; g: number; b: number; a: number };
  roleFontSize: number;
  quoteIconColor: { r: number; g: number; b: number; a: number };
  // Avatar
  avatarSize: number;
  avatarBorderRadius: number;
  // Hover states
  hoverMode: 'group' | 'independent';
  hoverBackground: { r: number; g: number; b: number; a: number };
  hoverBorderColor: { r: number; g: number; b: number; a: number };
  hoverShadow: number;
  hoverScale: number;
  transitionDuration: number;
}

const defaultProps: TestimonialsProps = {
  title: 'What Our Clients Say',
  items: [
    {
      id: 'test-1',
      quote:
        'This product has completely transformed how we work. Highly recommended!',
      author: 'Sarah Johnson',
      role: 'CEO, TechStart',
      avatarUrl: '',
    },
    {
      id: 'test-2',
      quote:
        'Amazing experience from start to finish. The team was incredibly helpful.',
      author: 'Michael Chen',
      role: 'Product Manager, Innovate Inc',
      avatarUrl: '',
    },
    {
      id: 'test-3',
      quote: "Best investment we've made for our business this year.",
      author: 'Emily Davis',
      role: 'Marketing Director, GrowthCo',
      avatarUrl: '',
    },
  ],
  backgroundColor: { r: 248, g: 250, b: 252, a: 1 },
  backgroundImageUrl: '',
  padding: '48px 32px',
  margin: '0 0 32px 0',
  cardBackground: { r: 255, g: 255, b: 255, a: 1 },
  cardBorderColor: { r: 229, g: 231, b: 235, a: 1 },
  cardBorderRadius: 12,
  cardPadding: 24,
  cardShadow: 4,
  gap: 24,
  titleColor: { r: 17, g: 24, b: 39, a: 1 },
  titleFontSize: 28,
  quoteColor: { r: 55, g: 65, b: 81, a: 1 },
  quoteFontSize: 16,
  authorColor: { r: 17, g: 24, b: 39, a: 1 },
  authorFontSize: 14,
  roleColor: { r: 107, g: 114, b: 128, a: 1 },
  roleFontSize: 12,
  quoteIconColor: { r: 209, g: 213, b: 219, a: 1 },
  avatarSize: 48,
  avatarBorderRadius: 50,
  hoverMode: 'independent',
  hoverBackground: { r: 255, g: 255, b: 255, a: 1 },
  hoverBorderColor: { r: 59, g: 130, b: 246, a: 1 },
  hoverShadow: 12,
  hoverScale: 1.02,
  transitionDuration: 300,
};

const rgba = (c?: { r: number; g: number; b: number; a: number }) =>
  c ? `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` : undefined;

export const Testimonials: UserComponent<Partial<TestimonialsProps>> = (
  props,
) => {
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
    backgroundImageUrl,
    padding,
    margin,
    cardBackground,
    cardBorderColor,
    cardBorderRadius,
    cardPadding,
    cardShadow,
    gap,
    titleColor,
    titleFontSize,
    quoteColor,
    quoteFontSize,
    authorColor,
    authorFontSize,
    roleColor,
    roleFontSize,
    quoteIconColor,
    avatarSize,
    avatarBorderRadius,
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
        const currentItems = [...((p.items as Testimonial[]) || [])];
        const idx = currentItems.findIndex((item) => item.id === afterId);
        const newItem: Testimonial = {
          id: `test-${Date.now()}`,
          quote: 'Enter testimonial quote here...',
          author: 'Author Name',
          role: 'Position, Company',
          avatarUrl: '',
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
        const currentItems = (p.items as Testimonial[]) || [];
        if (currentItems.length <= 1) return;
        p.items = currentItems.filter((item) => item.id !== id);
      });
    },
    [setProp],
  );

  const moveItem = useCallback(
    (id: string, direction: -1 | 1) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as Testimonial[]) || [])];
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
    (id: string, field: keyof Testimonial, value: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as Testimonial[]) || [])];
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
      transition: `all ${transitionDuration}ms ease`,
      boxShadow: hovered
        ? `0 ${hoverShadow}px ${hoverShadow * 2}px rgba(0,0,0,0.1)`
        : `0 ${cardShadow}px ${cardShadow * 2}px rgba(0,0,0,0.05)`,
      transform: hovered ? `scale(${hoverScale})` : 'scale(1)',
      position: 'relative',
    };
  };

  const containerStyle: React.CSSProperties = {
    background: backgroundImageUrl
      ? `url(${backgroundImageUrl}) center/cover no-repeat, ${rgba(backgroundColor)}`
      : rgba(backgroundColor),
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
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
                  title="Add testimonial"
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
                  title="Delete testimonial"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            )}

            <div style={{ position: 'relative', marginBottom: 16 }}>
              <span
                style={{
                  fontSize: 48,
                  color: rgba(quoteIconColor),
                  lineHeight: 1,
                  position: 'absolute',
                  top: -10,
                  left: 0,
                }}
              >
                {`“`}
              </span>
              <ContentEditable
                html={item.quote}
                disabled={!enabled}
                tagName="p"
                onChange={(e) =>
                  updateItemField(item.id, 'quote', e.target.value)
                }
                style={{
                  color: rgba(quoteColor),
                  fontSize: quoteFontSize,
                  fontStyle: 'italic',
                  lineHeight: 1.6,
                  margin: 0,
                  paddingLeft: 24,
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                borderTop: '1px solid #e5e7eb',
                paddingTop: 16,
              }}
            >
              {item.avatarUrl ? (
                <img
                  src={item.avatarUrl}
                  alt={item.author}
                  style={{
                    width: avatarSize,
                    height: avatarSize,
                    borderRadius: `${avatarBorderRadius}%`,
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: avatarSize,
                    height: avatarSize,
                    borderRadius: `${avatarBorderRadius}%`,
                    background: '#e5e7eb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <User size={avatarSize * 0.5} color="#9ca3af" />
                </div>
              )}

              <div>
                <ContentEditable
                  html={item.author}
                  disabled={!enabled}
                  tagName="div"
                  onChange={(e) =>
                    updateItemField(item.id, 'author', e.target.value)
                  }
                  style={{
                    color: rgba(authorColor),
                    fontSize: authorFontSize,
                    fontWeight: 600,
                  }}
                />
                <ContentEditable
                  html={item.role}
                  disabled={!enabled}
                  tagName="div"
                  onChange={(e) =>
                    updateItemField(item.id, 'role', e.target.value)
                  }
                  style={{
                    color: rgba(roleColor),
                    fontSize: roleFontSize,
                  }}
                />
              </div>
            </div>

            {enabled && (
              <input
                type="text"
                placeholder="Avatar URL..."
                value={item.avatarUrl}
                onChange={(e) =>
                  updateItemField(item.id, 'avatarUrl', e.target.value)
                }
                style={{
                  width: '100%',
                  marginTop: 12,
                  padding: '6px 10px',
                  fontSize: 11,
                  border: '1px solid #e2e8f0',
                  borderRadius: 4,
                  background: '#f8fafc',
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

Testimonials.craft = {
  displayName: 'Testimonials',
  props: defaultProps,
  related: {
    toolbar: TestimonialsSettings,
  },
};
