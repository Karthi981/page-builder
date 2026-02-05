'use client';

import React, { useState, useCallback } from 'react';
import { useNode } from '@craftjs/core';
import { styled } from 'styled-components';
import { Plus, Trash2, GripVertical } from 'lucide-react';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ItemRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
    background: #f8fafc;
  }
`;

const DragHandle = styled.div`
  cursor: grab;
  color: #94a3b8;
  display: flex;
  align-items: center;

  &:active {
    cursor: grabbing;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const ItemIndex = styled.span`
  font-size: 10px;
  font-weight: 600;
  color: #94a3b8;
  min-width: 18px;
  text-align: center;
`;

const ItemLabel = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  font-size: 12px;
  color: #374151;
  padding: 4px;
  border-radius: 4px;

  &:focus {
    outline: none;
    background: #e2e8f0;
  }

  &::placeholder {
    color: #94a3b8;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 4px;
`;

const IconButton = styled.button<{ $variant?: 'danger' | 'default' }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 4px;
  background: ${({ $variant }) =>
    $variant === 'danger' ? '#fef2f2' : '#f1f5f9'};
  color: ${({ $variant }) => ($variant === 'danger' ? '#ef4444' : '#64748b')};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: ${({ $variant }) =>
      $variant === 'danger' ? '#fee2e2' : '#e2e8f0'};
    color: ${({ $variant }) => ($variant === 'danger' ? '#dc2626' : '#3b82f6')};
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

const MoveButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const MoveButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 12px;
  border: none;
  border-radius: 2px;
  background: #f1f5f9;
  color: #64748b;
  cursor: pointer;
  font-size: 8px;
  transition: all 0.15s ease;

  &:hover {
    background: #e2e8f0;
    color: #3b82f6;
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 10px;
  border: 2px dashed #e2e8f0;
  border-radius: 6px;
  background: transparent;
  color: #64748b;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #3b82f6;
    color: #3b82f6;
    background: #f8fafc;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const EmptyState = styled.div`
  padding: 24px;
  text-align: center;
  color: #94a3b8;
  font-size: 12px;
  border: 2px dashed #e2e8f0;
  border-radius: 6px;
`;

const MaxItemsWarning = styled.div`
  padding: 8px 12px;
  background: #fef3c7;
  border: 1px solid #fcd34d;
  border-radius: 6px;
  font-size: 11px;
  color: #92400e;
  text-align: center;
`;

interface ItemListControlProps {
  propKey: string;
  labelKey?: string;
  minItems?: number;
  maxItems?: number;
  addLabel?: string;
  itemLabel?: string;
  createNewItem: () => Record<string, unknown>;
}

export const ItemListControl: React.FC<ItemListControlProps> = ({
  propKey,
  labelKey = 'title',
  minItems = 1,
  maxItems = 20,
  addLabel = 'Add Item',
  itemLabel = 'Item',
  createNewItem,
}) => {
  const {
    actions: { setProp },
    items,
  } = useNode((node) => ({
    items: (node.data.props[propKey] as Record<string, unknown>[]) || [],
  }));

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const addItem = useCallback(() => {
    if (items.length >= maxItems) return;

    setProp((props: Record<string, unknown>) => {
      const currentItems = (props[propKey] as Record<string, unknown>[]) || [];
      const newItem = { ...createNewItem(), id: `item-${Date.now()}` };
      props[propKey] = [...currentItems, newItem];
    });
  }, [items.length, maxItems, propKey, createNewItem, setProp]);

  const removeItem = useCallback(
    (index: number) => {
      if (items.length <= minItems) return;

      setProp((props: Record<string, unknown>) => {
        const currentItems = [
          ...((props[propKey] as Record<string, unknown>[]) || []),
        ];
        currentItems.splice(index, 1);
        props[propKey] = currentItems;
      });
    },
    [items.length, minItems, propKey, setProp],
  );

  const moveItem = useCallback(
    (index: number, direction: -1 | 1) => {
      const newIndex = index + direction;
      if (newIndex < 0 || newIndex >= items.length) return;

      setProp((props: Record<string, unknown>) => {
        const currentItems = [
          ...((props[propKey] as Record<string, unknown>[]) || []),
        ];
        const [movedItem] = currentItems.splice(index, 1);
        currentItems.splice(newIndex, 0, movedItem);
        props[propKey] = currentItems;
      });
    },
    [items.length, propKey, setProp],
  );

  const updateItemLabel = useCallback(
    (index: number, value: string) => {
      setProp((props: Record<string, unknown>) => {
        const currentItems = [
          ...((props[propKey] as Record<string, unknown>[]) || []),
        ];
        if (currentItems[index]) {
          currentItems[index] = { ...currentItems[index], [labelKey]: value };
          props[propKey] = currentItems;
        }
      }, 300);
    },
    [propKey, labelKey, setProp],
  );

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) return;

    setProp((props: Record<string, unknown>) => {
      const currentItems = [
        ...((props[propKey] as Record<string, unknown>[]) || []),
      ];
      const [movedItem] = currentItems.splice(draggedIndex, 1);
      currentItems.splice(dropIndex, 0, movedItem);
      props[propKey] = currentItems;
    });

    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  if (!items || items.length === 0) {
    return (
      <Container>
        <EmptyState>No items yet</EmptyState>
        <AddButton onClick={addItem}>
          <Plus /> {addLabel}
        </AddButton>
      </Container>
    );
  }

  return (
    <Container>
      {items.map((item, idx) => (
        <ItemRow
          key={(item.id as string) || idx}
          draggable
          onDragStart={(e) => handleDragStart(e, idx)}
          onDragOver={(e) => handleDragOver(e, idx)}
          onDrop={(e) => handleDrop(e, idx)}
          onDragEnd={handleDragEnd}
          style={{
            opacity: draggedIndex === idx ? 0.5 : 1,
          }}
        >
          <DragHandle>
            <GripVertical />
          </DragHandle>
          <ItemIndex>{idx + 1}</ItemIndex>
          <ItemLabel
            value={(item[labelKey] as string) || `${itemLabel} ${idx + 1}`}
            onChange={(e) => updateItemLabel(idx, e.target.value)}
            placeholder={`${itemLabel} ${idx + 1}`}
          />
          <MoveButtons>
            <MoveButton
              onClick={() => moveItem(idx, -1)}
              disabled={idx === 0}
              title="Move up"
            >
              ▲
            </MoveButton>
            <MoveButton
              onClick={() => moveItem(idx, 1)}
              disabled={idx === items.length - 1}
              title="Move down"
            >
              ▼
            </MoveButton>
          </MoveButtons>
          <ActionButtons>
            <IconButton
              $variant="danger"
              onClick={() => removeItem(idx)}
              disabled={items.length <= minItems}
              title="Delete item"
            >
              <Trash2 />
            </IconButton>
          </ActionButtons>
        </ItemRow>
      ))}

      {items.length >= maxItems ? (
        <MaxItemsWarning>Maximum of {maxItems} items reached</MaxItemsWarning>
      ) : (
        <AddButton onClick={addItem}>
          <Plus /> {addLabel}
        </AddButton>
      )}
    </Container>
  );
};
