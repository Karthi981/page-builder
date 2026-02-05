'use client';

import { UserComponent, useEditor, useNode } from '@craftjs/core';
import React, { useState, useCallback } from 'react';
import ContentEditable from 'react-contenteditable';
import { TabsSettings } from './TabsSettings';
import { Plus, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

interface TabItem {
  id: string;
  label: string;
  content: string;
}

interface TabsProps {
  items: TabItem[];
  // Tab styling
  tabBackground: { r: number; g: number; b: number; a: number };
  activeTabBackground: { r: number; g: number; b: number; a: number };
  tabTextColor: { r: number; g: number; b: number; a: number };
  activeTabTextColor: { r: number; g: number; b: number; a: number };
  tabBorderColor: { r: number; g: number; b: number; a: number };
  tabBorderRadius: number;
  tabPadding: string;
  tabFontSize: number;
  tabFontWeight: number;
  // Content styling
  contentBackground: { r: number; g: number; b: number; a: number };
  contentBorderColor: { r: number; g: number; b: number; a: number };
  contentPadding: string;
  contentFontSize: number;
  contentTextColor: { r: number; g: number; b: number; a: number };
  // Container
  margin: string;
  gap: number;
  // Hover
  hoverTabBackground: { r: number; g: number; b: number; a: number };
  transitionDuration: number;
}

const defaultProps: TabsProps = {
  items: [
    {
      id: 'tab-1',
      label: 'Tab 1',
      content: 'Content for Tab 1. You can edit this text directly.',
    },
    {
      id: 'tab-2',
      label: 'Tab 2',
      content: 'Content for Tab 2. Click to edit this content.',
    },
    {
      id: 'tab-3',
      label: 'Tab 3',
      content: 'Content for Tab 3. Add your own content here.',
    },
  ],
  tabBackground: { r: 243, g: 244, b: 246, a: 1 },
  activeTabBackground: { r: 59, g: 130, b: 246, a: 1 },
  tabTextColor: { r: 107, g: 114, b: 128, a: 1 },
  activeTabTextColor: { r: 255, g: 255, b: 255, a: 1 },
  tabBorderColor: { r: 229, g: 231, b: 235, a: 1 },
  tabBorderRadius: 8,
  tabPadding: '12px 20px',
  tabFontSize: 14,
  tabFontWeight: 500,
  contentBackground: { r: 255, g: 255, b: 255, a: 1 },
  contentBorderColor: { r: 229, g: 231, b: 235, a: 1 },
  contentPadding: '24px',
  contentFontSize: 14,
  contentTextColor: { r: 55, g: 65, b: 81, a: 1 },
  margin: '0 0 24px 0',
  gap: 4,
  hoverTabBackground: { r: 229, g: 231, b: 235, a: 1 },
  transitionDuration: 200,
};

const rgba = (c?: { r: number; g: number; b: number; a: number }) =>
  c ? `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` : undefined;

export const Tabs: UserComponent<Partial<TabsProps>> = (props) => {
  const {
    connectors: { connect, drag },
    setProp,
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const [activeTabId, setActiveTabId] = useState<string>(
    defaultProps.items[0].id,
  );
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const {
    items,
    tabBackground,
    activeTabBackground,
    tabTextColor,
    activeTabTextColor,
    tabBorderColor,
    tabBorderRadius,
    tabPadding,
    tabFontSize,
    tabFontWeight,
    contentBackground,
    contentBorderColor,
    contentPadding,
    contentFontSize,
    contentTextColor,
    margin,
    gap,
    hoverTabBackground,
    transitionDuration,
  } = { ...defaultProps, ...props };

  // Ensure activeTabId is valid
  const activeTab = items.find((t) => t.id === activeTabId) || items[0];

  const addTab = useCallback(
    (afterId: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as TabItem[]) || [])];
        const idx = currentItems.findIndex((item) => item.id === afterId);
        const newItem: TabItem = {
          id: `tab-${Date.now()}`,
          label: `Tab ${currentItems.length + 1}`,
          content: 'New tab content. Click to edit.',
        };
        currentItems.splice(idx + 1, 0, newItem);
        p.items = currentItems;
      });
    },
    [setProp],
  );

  const removeTab = useCallback(
    (id: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = (p.items as TabItem[]) || [];
        if (currentItems.length <= 1) return;
        p.items = currentItems.filter((item) => item.id !== id);
        // Update active tab if removed
        if (activeTabId === id) {
          const remaining = currentItems.filter((item) => item.id !== id);
          setActiveTabId(remaining[0]?.id || '');
        }
      });
    },
    [setProp, activeTabId],
  );

  const moveTab = useCallback(
    (id: string, direction: -1 | 1) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as TabItem[]) || [])];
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

  const updateTabField = useCallback(
    (id: string, field: 'label' | 'content', value: string) => {
      setProp((p: Record<string, unknown>) => {
        const currentItems = [...((p.items as TabItem[]) || [])];
        const idx = currentItems.findIndex((item) => item.id === id);
        if (idx !== -1) {
          currentItems[idx] = { ...currentItems[idx], [field]: value };
          p.items = currentItems;
        }
      }, 300);
    },
    [setProp],
  );

  const getTabStyle = (
    tabId: string,
    isActive: boolean,
  ): React.CSSProperties => {
    const isHovered = hoveredTab === tabId && !isActive;
    return {
      padding: tabPadding,
      background: isActive
        ? rgba(activeTabBackground)
        : isHovered
          ? rgba(hoverTabBackground)
          : rgba(tabBackground),
      color: isActive ? rgba(activeTabTextColor) : rgba(tabTextColor),
      border: 'none',
      borderRadius: `${tabBorderRadius}px ${tabBorderRadius}px 0 0`,
      cursor: 'pointer',
      fontSize: tabFontSize,
      fontWeight: isActive ? 600 : tabFontWeight,
      transition: `all ${transitionDuration}ms ease`,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
    };
  };

  const controlBtnStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 18,
    height: 18,
    border: 'none',
    borderRadius: 3,
    background: 'rgba(0,0,0,0.1)',
    color: 'inherit',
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
          gap,
          borderBottom: `2px solid ${rgba(tabBorderColor)}`,
          flexWrap: 'wrap',
        }}
      >
        {items.map((tab, idx) => (
          <button
            key={tab.id}
            style={
              getTabStyle(
                tab.id,
                tab.id === activeTab?.id,
              ) as React.CSSProperties
            }
            onClick={() => setActiveTabId(tab.id)}
            onMouseEnter={() => setHoveredTab(tab.id)}
            onMouseLeave={() => setHoveredTab(null)}
          >
            <ContentEditable
              html={tab.label}
              disabled={!enabled}
              tagName="span"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              onChange={(e) => updateTabField(tab.id, 'label', e.target.value)}
              style={{ minWidth: 40 }}
            />

            {enabled && tab.id === activeTab?.id && (
              <div
                style={{ display: 'flex', gap: 2, marginLeft: 4 }}
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
              >
                <button
                  style={controlBtnStyle}
                  onClick={() => moveTab(tab.id, -1)}
                  disabled={idx === 0}
                  title="Move left"
                >
                  <ChevronLeft size={10} />
                </button>
                <button
                  style={controlBtnStyle}
                  onClick={() => moveTab(tab.id, 1)}
                  disabled={idx === items.length - 1}
                  title="Move right"
                >
                  <ChevronRight size={10} />
                </button>
                <button
                  style={controlBtnStyle}
                  onClick={() => addTab(tab.id)}
                  title="Add tab"
                >
                  <Plus size={10} />
                </button>
                <button
                  style={{
                    ...controlBtnStyle,
                    background: 'rgba(239,68,68,0.2)',
                  }}
                  onClick={() => removeTab(tab.id)}
                  disabled={items.length <= 1}
                  title="Delete tab"
                >
                  <Trash2 size={10} />
                </button>
              </div>
            )}
          </button>
        ))}
      </div>

      <div
        style={{
          background: rgba(contentBackground),
          border: `1px solid ${rgba(contentBorderColor)}`,
          borderTop: 'none',
          padding: contentPadding,
          borderRadius: `0 0 ${tabBorderRadius}px ${tabBorderRadius}px`,
          minHeight: 120,
        }}
      >
        <ContentEditable
          html={activeTab?.content || ''}
          disabled={!enabled}
          tagName="div"
          onChange={(e) => {
            if (activeTab) {
              updateTabField(activeTab.id, 'content', e.target.value);
            }
          }}
          style={{
            color: rgba(contentTextColor),
            fontSize: contentFontSize,
            lineHeight: 1.6,
          }}
        />
      </div>
    </div>
  );
};

Tabs.craft = {
  displayName: 'Tabs',
  props: defaultProps,
  related: {
    toolbar: TabsSettings,
  },
};
