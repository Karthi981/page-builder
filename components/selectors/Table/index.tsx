'use client';

import { useNode } from '@craftjs/core';
import React, { useState } from 'react';
import { TableSettings } from './TableSettings';

interface TableProps {
  rows?: number;
  cols?: number;
  borderColor?: {
    r: number | string;
    g: number | string;
    b: number | string;
    a: number | string;
  };
  headerBackground?: {
    r: number | string;
    g: number | string;
    b: number | string;
    a: number | string;
  };
  cellPadding?: number;
  margin?: string;
  data?: string[][];
}

function getTableStyles(props: TableProps) {
  const borderColor = props.borderColor
    ? `rgba(${props.borderColor.r}, ${props.borderColor.g}, ${props.borderColor.b}, ${props.borderColor.a})`
    : '#d0d0d0';
  const headerBackground = props.headerBackground
    ? `rgba(${props.headerBackground.r}, ${props.headerBackground.g}, ${props.headerBackground.b}, ${props.headerBackground.a})`
    : '#f5f5f5';

  return {
    width: '100%',
    borderCollapse: 'collapse' as const,
    margin: props.margin || '0 0 16px 0',
    fontSize: 14,
    borderColor,
    cellPadding: props.cellPadding || 12,
    headerBackground,
  };
}

export function Table(props: TableProps) {
  const { connectors: { connect, drag }, selected } = useNode((node) => ({
    selected: node.events.selected,
  }));
  const defaultData = Array.from({ length: props.rows || 3 }, (_, row) =>
    Array.from({ length: props.cols || 3 }, (_, col) =>
      row === 0 ? `Header ${col + 1}` : `Cell ${row}-${col}`
    )
  );
  const [data, setData] = useState(props.data || defaultData);
  const tableConfig = getTableStyles(props);

  const handleCellChange = (row: number, col: number, value: string) => {
    const newData = data.map((r) => [...r]);
    newData[row][col] = value;
    setData(newData);
  };

  const cellStyle = {
    border: `1px solid ${tableConfig.borderColor}`,
    padding: tableConfig.cellPadding,
    textAlign: 'left' as const,
  };

  const headerStyle = {
    ...cellStyle,
    background: tableConfig.headerBackground,
    fontWeight: 600,
  };

  return (
    <table
      ref={(ref) => { if (ref) connect(drag(ref)); }}
      style={{
        width: tableConfig.width,
        borderCollapse: tableConfig.borderCollapse,
        margin: tableConfig.margin,
        fontSize: tableConfig.fontSize,
      }}
    >
      <tbody>
        {data.map((row, rowIdx) => (
          <tr key={rowIdx} style={{ display: rowIdx === 0 ? undefined : undefined }}>
            {row.map((cell, colIdx) => (
              <td
                key={`${rowIdx}-${colIdx}`}
                style={rowIdx === 0 ? headerStyle : cellStyle}
                contentEditable={selected}
                suppressContentEditableWarning
                onBlur={(e) => handleCellChange(rowIdx, colIdx, (e.target as HTMLTableCellElement).textContent || '')}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

Table.craft = {
  displayName: 'Table',
  defaultProps: {
    rows: 3,
    cols: 3,
    borderColor: { r: 208, g: 208, b: 208, a: 1 },
    headerBackground: { r: 245, g: 245, b: 245, a: 1 },
    cellPadding: 12,
    margin: '0 0 16px 0',
  },
  related: {
    toolbar: TableSettings,
  },
};
