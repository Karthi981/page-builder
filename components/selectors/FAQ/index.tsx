'use client';

import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React, { useState, useCallback } from 'react';
import ContentEditable from 'react-contenteditable';
import { FAQSettings } from './FAQSettings';
import { Plus, Trash2, ChevronUp, ChevronDown } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQProps {
  title: string;
  items: FAQItem[];
  // Container styling
  backgroundColor: { r: number; g: number; b: number; a: number };
  padding: string;
  margin: string;
  borderRadius: number;
  // Item styling
  itemBackground: { r: number; g: number; b: number; a: number };
  itemBorderColor: { r: number; g: number; b: number; a: number };
  itemBorderRadius: number;
  gap: number;
  // Typography
  titleColor: { r: number; g: number; b: number; a: number };
  titleFontSize: number;
  questionColor: { r: number; g: number; b: number; a: number };
  questionFontSize: number;
  answerColor: { r: number; g: number; b: number; a: number };
  answerFontSize: number;
  // Hover states
  hoverMode: 'group' | 'independent';
  hoverBackground: { r: number; g: number; b: number; a: number };
  hoverBorderColor: { r: number; g: number; b: number; a: number };
  hoverShadow: number;
  transitionDuration: number;
  // Icon
  iconColor: { r: number; g: number; b: number; a: number };
}

const defaultProps: FAQProps = {
  title: 'Frequently Asked Questions',
  items: [
    {
      id: 'faq-1',
      question: 'What is this product?',
      answer:
        'This is an amazing product that helps you build beautiful pages quickly and easily.',
    },
    {
      id: 'faq-2',
      question: 'How do I get started?',
      answer:
        'Simply sign up for an account and start building your first page using our intuitive drag-and-drop interface.',
    },
    {
      id: 'faq-3',
      question: 'Is there a free trial?',
      answer:
        'Yes! We offer a 14-day free trial with full access to all features.',
    },
  ],
  backgroundColor: { r: 255, g: 255, b: 255, a: 1 },
  padding: '32px',
  margin: '0 0 32px 0',
  borderRadius: 8,
  itemBackground: { r: 249, g: 250, b: 251, a: 1 },
  itemBorderColor: { r: 229, g: 231, b: 235, a: 1 },
  itemBorderRadius: 8,
  gap: 12,
  titleColor: { r: 17, g: 24, b: 39, a: 1 },
  titleFontSize: 28,
  questionColor: { r: 17, g: 24, b: 39, a: 1 },
  questionFontSize: 16,
  answerColor: { r: 107, g: 114, b: 128, a: 1 },
  answerFontSize: 14,
  hoverMode: 'independent',
  hoverBackground: { r: 243, g: 244, b: 246, a: 1 },
  hoverBorderColor: { r: 59, g: 130, b: 246, a: 1 },
  hoverShadow: 4,
  transitionDuration: 300,
  iconColor: { r: 107, g: 114, b: 128, a: 1 },
};

const rgba = (c?: { r: number; g: number; b: number; a: number }) =>
  c ? `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` : undefined;

export const FAQ: UserComponent<Partial<FAQProps>> = (props) => {
  const {
    connectors: { connect, drag },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const [openItems, setOpenItems] = useState<Set<string>>(
    new Set([defaultProps.items[0]?.id]),
  );
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isContainerHovered, setIsContainerHovered] = useState(false);

  const {
    title,
    items,
    backgroundColor,
    padding,
    margin,
    borderRadius,
    itemBackground,
    itemBorderColor,
    itemBorderRadius,
    gap,
    titleColor,
    titleFontSize,
    questionColor,
    questionFontSize,
    answerColor,
    answerFontSize,
    hoverMode,
    hoverBackground,
    hoverBorderColor,
    hoverShadow,
    transitionDuration,
    iconColor,
  } = { ...defaultProps, ...props };

  const toggleItem = (id: string) => {
    const newOpen = new Set(openItems);
    if (newOpen.has(id)) newOpen.delete(id);
    else newOpen.add(id);
    setOpenItems(newOpen);
  };

  const addItem = useCallback(
    (afterId: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as FAQItem[]) || [])];
        const idx = currentItems.findIndex((item) => item.id === afterId);
        const newItem: FAQItem = {
          id: `faq-${Date.now()}`,
          question: 'New Question',
          answer: 'Enter your answer here.',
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
        const currentItems = (p.items as FAQItem[]) || [];
        if (currentItems.length <= 1) return;
        p.items = currentItems.filter((item) => item.id !== id);
      });
    },
    [setProp],
  );

  const moveItem = useCallback(
    (id: string, direction: -1 | 1) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as FAQItem[]) || [])];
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
    (id: string, field: 'question' | 'answer', value: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as FAQItem[]) || [])];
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

  const getItemStyle = (itemId: string): React.CSSProperties => {
    const hovered = isItemHovered(itemId);
    return {
      background: hovered ? rgba(hoverBackground) : rgba(itemBackground),
      border: `1px solid ${hovered ? rgba(hoverBorderColor) : rgba(itemBorderColor)}`,
      borderRadius: itemBorderRadius,
      overflow: 'hidden',
      transition: `all ${transitionDuration}ms ease`,
      boxShadow:
        hovered && hoverShadow > 0
          ? `0 ${hoverShadow}px ${hoverShadow * 2}px rgba(0,0,0,0.1)`
          : 'none',
    };
  };

  const containerStyle: React.CSSProperties = {
    background: rgba(backgroundColor),
    padding,
    margin,
    borderRadius,
  };

  const titleStyle: React.CSSProperties = {
    color: rgba(titleColor),
    fontSize: titleFontSize,
    fontWeight: 700,
    marginBottom: 24,
    textAlign: 'center',
  };

  const itemsContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap,
  };

  const questionButtonStyle: React.CSSProperties = {
    width: '100%',
    padding: '16px',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    textAlign: 'left',
  };

  const answerStyle = (isOpen: boolean): React.CSSProperties => ({
    maxHeight: isOpen ? '500px' : '0',
    overflow: 'hidden',
    transition: `all ${transitionDuration}ms ease`,
    padding: isOpen ? '0 16px 16px 16px' : '0 16px',
    opacity: isOpen ? 1 : 0,
  });

  const itemControlsStyle: React.CSSProperties = {
    display: 'flex',
    gap: 4,
    marginLeft: 8,
  };

  const controlBtnStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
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

      <div style={itemsContainerStyle}>
        {items.map((item, idx) => (
          <div
            key={item.id}
            style={getItemStyle(item.id)}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <div
              style={questionButtonStyle}
              onClick={() => toggleItem(item.id)}
            >
              <ContentEditable
                html={item.question}
                disabled={!enabled}
                tagName="span"
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
                onChange={(e) =>
                  updateItemField(item.id, 'question', e.target.value)
                }
                style={{
                  color: rgba(questionColor),
                  fontSize: questionFontSize,
                  fontWeight: 600,
                  flex: 1,
                }}
              />

              {enabled && (
                <div
                  style={itemControlsStyle}
                  onClick={(e) => e.stopPropagation()}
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
                    title="Add item below"
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    style={{
                      ...controlBtnStyle,
                      background: '#fef2f2',
                      color: '#ef4444',
                    }}
                    onClick={() => removeItem(item.id)}
                    disabled={items.length <= 1}
                    title="Delete item"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              )}

              <span
                style={{ color: rgba(iconColor), marginLeft: 12, fontSize: 18 }}
              >
                {openItems.has(item.id) ? '−' : '+'}
              </span>
            </div>

            <div style={answerStyle(openItems.has(item.id))}>
              <ContentEditable
                html={item.answer}
                disabled={!enabled}
                tagName="p"
                onChange={(e) =>
                  updateItemField(item.id, 'answer', e.target.value)
                }
                style={{
                  color: rgba(answerColor),
                  fontSize: answerFontSize,
                  lineHeight: 1.6,
                  margin: 0,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

FAQ.craft = {
  displayName: 'FAQ Section',
  props: defaultProps,
  related: {
    toolbar: FAQSettings,
  },
};
