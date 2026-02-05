'use client';

import { useNode } from '@craftjs/core';
import React, { useState } from 'react';
import { ListSettings } from './ListSettings';

interface ListProps {
  listType?: 'ul' | 'ol';
  items?: string[];
  fontSize?: number;
  color?: {
    r: number | string;
    g: number | string;
    b: number | string;
    a: number | string;
  };
  gap?: number;
  padding?: string;
  margin?: string;
}

function getListStyles(props: ListProps) {
  const color = props.color
    ? `rgba(${props.color.r}, ${props.color.g}, ${props.color.b}, ${props.color.a})`
    : '#000';

  return {
    fontSize: props.fontSize || 16,
    color,
    gap: props.gap || 8,
    padding: props.padding || '0 0 0 20px',
    margin: props.margin || '0',
    listStylePosition: 'outside' as const,
  };
}

function getListItemStyles(props: ListProps) {
  return {
    marginBottom: props.gap || 8,
  };
}

export function List(props: ListProps) {
  const { connectors: { connect, drag }, selected, actions } = useNode((node) => ({
    selected: node.events.selected,
  }));
  const [items, setItems] = useState(props.items || ['Item 1', 'Item 2', 'Item 3']);

  const ListTag = (props.listType || 'ul') as 'ul' | 'ol';
  const listStyles = getListStyles(props);
  const itemStyles = getListItemStyles(props);

  const handleItemChange = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    setItems(newItems);
    actions.setProp((innerProps: any) => {
      innerProps.items = newItems;
    });
  };

  return (
    <div ref={(ref) => { if (ref) connect(drag(ref)); }}>
      {React.createElement(
        ListTag,
        { style: listStyles },
        items.map((item, idx) => (
          <li
            key={idx}
            style={itemStyles}
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleItemChange(idx, (e.target as HTMLLIElement).textContent || '')}
          >
            {item}
          </li>
        ))
      )}
    </div>
  );
}

List.craft = {
  displayName: 'List',
  defaultProps: {
    listType: 'ul',
    items: ['Item 1', 'Item 2', 'Item 3'],
    fontSize: 16,
    color: { r: 0, g: 0, b: 0, a: 1 },
    gap: 8,
    padding: '0 0 0 20px',
    margin: '0 0 16px 0',
  },
  related: {
    toolbar: ListSettings,
  },
};
