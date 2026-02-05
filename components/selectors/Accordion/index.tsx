'use client';

import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React, { useState, useCallback } from 'react';
import ContentEditable from 'react-contenteditable';
import { AccordionSettings } from './AccordionSettings';
import { Plus, Trash2, ChevronUp, ChevronDown } from 'lucide-react';

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple: boolean;
  // Header styling
  headerBackground: { r: number; g: number; b: number; a: number };
  headerTextColor: { r: number; g: number; b: number; a: number };
  headerFontSize: number;
  headerFontWeight: number;
  headerPadding: string;
  // Content styling
  contentBackground: { r: number; g: number; b: number; a: number };
  contentTextColor: { r: number; g: number; b: number; a: number };
  contentFontSize: number;
  contentPadding: string;
  // Container
  borderColor: { r: number; g: number; b: number; a: number };
  borderWidth: number;
  borderRadius: number;
  margin: string;
  gap: number;
  // Icons
  iconColor: { r: number; g: number; b: number; a: number };
  iconSize: number;
  // Hover states
  hoverHeaderBackground: { r: number; g: number; b: number; a: number };
  transitionDuration: number;
}

const defaultProps: AccordionProps = {
  items: [
    {
      id: 'acc-1',
      title: 'Accordion Item 1',
      content: 'Content for accordion item 1. Click to edit.',
    },
    {
      id: 'acc-2',
      title: 'Accordion Item 2',
      content: 'Content for accordion item 2. Fully editable.',
    },
    {
      id: 'acc-3',
      title: 'Accordion Item 3',
      content: 'Content for accordion item 3. Add your own text.',
    },
  ],
  allowMultiple: false,
  headerBackground: { r: 249, g: 250, b: 251, a: 1 },
  headerTextColor: { r: 31, g: 41, b: 55, a: 1 },
  headerFontSize: 16,
  headerFontWeight: 600,
  headerPadding: '16px 20px',
  contentBackground: { r: 255, g: 255, b: 255, a: 1 },
  contentTextColor: { r: 75, g: 85, b: 99, a: 1 },
  contentFontSize: 14,
  contentPadding: '16px 20px',
  borderColor: { r: 229, g: 231, b: 235, a: 1 },
  borderWidth: 1,
  borderRadius: 8,
  margin: '0 0 16px 0',
  gap: 0,
  iconColor: { r: 107, g: 114, b: 128, a: 1 },
  iconSize: 20,
  hoverHeaderBackground: { r: 243, g: 244, b: 246, a: 1 },
  transitionDuration: 200,
};

const rgba = (c?: { r: number; g: number; b: number; a: number }) =>
  c ? `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` : undefined;

export const Accordion: UserComponent<Partial<AccordionProps>> = (props) => {
  const {
    connectors: { connect, drag },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const {
    items,
    allowMultiple,
    headerBackground,
    headerTextColor,
    headerFontSize,
    headerFontWeight,
    headerPadding,
    contentBackground,
    contentTextColor,
    contentFontSize,
    contentPadding,
    borderColor,
    borderWidth,
    borderRadius,
    margin,
    gap,
    iconColor,
    iconSize,
    hoverHeaderBackground,
    transitionDuration,
  } = { ...defaultProps, ...props };

  const [openIds, setOpenIds] = useState<Set<string>>(new Set([items[0]?.id]));
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const newSet = new Set(allowMultiple ? prev : []);
      if (prev.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const addItem = useCallback(
    (afterId: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as AccordionItem[]) || [])];
        const idx = currentItems.findIndex((item) => item.id === afterId);
        const newItem: AccordionItem = {
          id: `acc-${Date.now()}`,
          title: `Accordion Item ${currentItems.length + 1}`,
          content: 'New accordion content. Click to edit.',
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
        const currentItems = (p.items as AccordionItem[]) || [];
        if (currentItems.length <= 1) return;
        p.items = currentItems.filter((item) => item.id !== id);
      });
    },
    [setProp],
  );

  const moveItem = useCallback(
    (id: string, direction: -1 | 1) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as AccordionItem[]) || [])];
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

  const updateField = useCallback(
    (id: string, field: 'title' | 'content', value: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as AccordionItem[]) || [])];
        const idx = currentItems.findIndex((item) => item.id === id);
        if (idx !== -1) {
          currentItems[idx] = { ...currentItems[idx], [field]: value };
          p.items = currentItems;
        }
      }, 300);
    },
    [setProp],
  );

  const controlBtnStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
    border: 'none',
    borderRadius: 4,
    background: 'rgba(0,0,0,0.05)',
    color: rgba(iconColor),
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    padding: 0,
  };

  return (
    <div
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      style={{ margin }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap,
          border:
            gap === 0 ? `${borderWidth}px solid ${rgba(borderColor)}` : 'none',
          borderRadius: gap === 0 ? borderRadius : 0,
          overflow: 'hidden',
        }}
      >
        {items.map((item, idx) => {
          const isOpen = openIds.has(item.id);
          const isHovered = hoveredId === item.id;

          return (
            <div
              key={item.id}
              style={{
                border:
                  gap > 0
                    ? `${borderWidth}px solid ${rgba(borderColor)}`
                    : 'none',
                borderBottom:
                  gap === 0 && idx < items.length - 1
                    ? `${borderWidth}px solid ${rgba(borderColor)}`
                    : gap > 0
                      ? `${borderWidth}px solid ${rgba(borderColor)}`
                      : 'none',
                borderRadius: gap > 0 ? borderRadius : 0,
                overflow: 'hidden',
              }}
            >
              <button
                style={{
                  width: '100%',
                  padding: headerPadding,
                  background: isHovered
                    ? rgba(hoverHeaderBackground)
                    : rgba(headerBackground),
                  color: rgba(headerTextColor),
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: headerFontWeight,
                  fontSize: headerFontSize,
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: `all ${transitionDuration}ms ease`,
                }}
                onClick={() => toggleItem(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <ContentEditable
                  html={item.title}
                  disabled={!enabled}
                  tagName="span"
                  onClick={(e: React.MouseEvent) => e.stopPropagation()}
                  onChange={(e) =>
                    updateField(item.id, 'title', e.target.value)
                  }
                  style={{ flex: 1 }}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {enabled && (
                    <div
                      style={{ display: 'flex', gap: 4 }}
                      onClick={(e: React.MouseEvent) => e.stopPropagation()}
                    >
                      <button
                        style={controlBtnStyle}
                        onClick={() => moveItem(item.id, -1)}
                        disabled={idx === 0}
                        title="Move up"
                      >
                        <ChevronUp size={14} />
                      </button>
                      <button
                        style={controlBtnStyle}
                        onClick={() => moveItem(item.id, 1)}
                        disabled={idx === items.length - 1}
                        title="Move down"
                      >
                        <ChevronDown size={14} />
                      </button>
                      <button
                        style={controlBtnStyle}
                        onClick={() => addItem(item.id)}
                        title="Add item"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        style={{
                          ...controlBtnStyle,
                          background: 'rgba(239,68,68,0.1)',
                        }}
                        onClick={() => removeItem(item.id)}
                        disabled={items.length <= 1}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                  <span
                    style={{
                      color: rgba(iconColor),
                      transition: `transform ${transitionDuration}ms ease`,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                    }}
                  >
                    <ChevronDown size={iconSize} />
                  </span>
                </div>
              </button>

              <div
                style={{
                  maxHeight: isOpen ? '2000px' : '0',
                  overflow: 'hidden',
                  transition: `max-height ${transitionDuration}ms ease, opacity ${transitionDuration}ms ease`,
                  opacity: isOpen ? 1 : 0,
                  background: rgba(contentBackground),
                }}
              >
                <div style={{ padding: contentPadding }}>
                  <ContentEditable
                    html={item.content}
                    disabled={!enabled}
                    tagName="div"
                    onChange={(e) =>
                      updateField(item.id, 'content', e.target.value)
                    }
                    style={{
                      color: rgba(contentTextColor),
                      fontSize: contentFontSize,
                      lineHeight: 1.6,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

Accordion.craft = {
  displayName: 'Accordion',
  props: defaultProps,
  related: {
    toolbar: AccordionSettings,
  },
};
