import { useNode, useEditor } from '@craftjs/core';
import cx from 'classnames';
import debounce from 'debounce';
import { Resizable } from 're-resizable';
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { styled } from 'styled-components';

import {
  isPercentage,
  pxToPercent,
  percentToPx,
  getElementDimensions,
} from '../../utils/numToMeasurement';

const Indicators = styled.div<{ $bound?: 'row' | 'column' }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  span {
    position: absolute;
    width: 10px;
    height: 10px;
    background: #fff;
    border-radius: 100%;
    display: block;
    box-shadow: 0px 0px 12px -1px rgba(0, 0, 0, 0.25);
    z-index: 99999;
    pointer-events: none;
    border: 2px solid #9ca3af;
    &:nth-child(1) {
      ${(props) =>
        props.$bound
          ? props.$bound === 'row'
            ? `
                left: 50%;
                top: -5px;
                transform:translateX(-50%);
              `
            : `
              top: 50%;
              left: -5px;
              transform:translateY(-50%);
            `
          : `
              left: -5px;
              top:-5px;
            `}
    }
    &:nth-child(2) {
      right: -5px;
      top: -5px;
      display: ${(props) => (props.$bound ? 'none' : 'block')};
    }
    &:nth-child(3) {
      ${(props) =>
        props.$bound
          ? props.$bound === 'row'
            ? `
                left: 50%;
                bottom: -5px;
                transform:translateX(-50%);
              `
            : `
                bottom: 50%;
                left: -5px;
                transform:translateY(-50%);
              `
          : `
              left: -5px;
              bottom:-5px;
            `}
    }
    &:nth-child(4) {
      bottom: -5px;
      right: -5px;
      display: ${(props) => (props.$bound ? 'none' : 'block')};
    }
  }
`;

type ResizerProps = {
  propKey: { width: string; height: string };
  children: React.ReactNode;
  [key: string]: unknown;
};

export const Resizer = ({ propKey, children, ...props }: ResizerProps) => {
  const {
    id,
    actions: { setProp },
    connectors: { connect },
    fillSpace,
    nodeWidth,
    nodeHeight,
    parent,
    active,
    inNodeContext,
  } = useNode((node) => ({
    parent: node.data.parent,
    active: node.events.selected,
    nodeWidth: node.data.props[propKey.width],
    nodeHeight: node.data.props[propKey.height],
    fillSpace: node.data.props.fillSpace,
  }));

  const { isRootNode, parentDirection } = useEditor((state, query) => {
    return {
      parentDirection:
        parent &&
        state.nodes[parent] &&
        state.nodes[parent].data.props.flexDirection,
      isRootNode: query.node(id).isRoot(),
    };
  });

  const resizable = useRef<Resizable>(null);
  const isResizing = useRef<boolean>(false);
  const editingDimensions = useRef<{
    width: string | number;
    height: string | number;
  } | null>(null);
  const nodeDimensions = useRef<{
    width: string | number;
    height: string | number;
  } | null>(null);

  useEffect(() => {
    nodeDimensions.current = { width: nodeWidth, height: nodeHeight };
  }, [nodeWidth, nodeHeight]);

  /**
   * Using an internal value to ensure the width/height set in the node is converted to px
   * because for some reason the <re-resizable /> library does not work well with percentages.
   */
  const [internalDimensions, setInternalDimensions] = useState({
    width: nodeWidth,
    height: nodeHeight,
  });

  const updateInternalDimensionsInPx = useCallback(() => {
    const { width: nodeWidth, height: nodeHeight } =
      nodeDimensions.current || {};

    const width = percentToPx(
      String(nodeWidth || ''),
      resizable.current &&
        resizable.current.resizable &&
        resizable.current.resizable.parentElement
        ? getElementDimensions(resizable.current.resizable.parentElement).width
        : 0,
    );
    const height = percentToPx(
      String(nodeHeight || ''),
      resizable.current &&
        resizable.current.resizable &&
        resizable.current.resizable.parentElement
        ? getElementDimensions(resizable.current.resizable.parentElement).height
        : 0,
    );

    setInternalDimensions({
      width,
      height,
    });
  }, []);

  const updateInternalDimensionsWithOriginal = useCallback(() => {
    const { width: nodeWidth, height: nodeHeight } =
      nodeDimensions.current || {};
    setInternalDimensions({
      width: nodeWidth,
      height: nodeHeight,
    });
  }, []);

  const getUpdatedDimensions = (
    width: number,
    height: number,
  ): { width: number; height: number } | undefined => {
    if (!resizable.current || !resizable.current.resizable) return;
    const dom = resizable.current.resizable;
    if (!dom || !editingDimensions.current) return;

    const currentWidth = parseInt(String(editingDimensions.current.width), 10),
      currentHeight = parseInt(String(editingDimensions.current.height), 10);

    return {
      width: currentWidth + parseInt(String(width), 10),
      height: currentHeight + parseInt(String(height), 10),
    };
  };

  useEffect(() => {
    if (!isResizing.current) {
      requestAnimationFrame(() => {
        updateInternalDimensionsWithOriginal();
      });
    }
  }, [nodeWidth, nodeHeight, updateInternalDimensionsWithOriginal]);

  useEffect(() => {
    const listener = debounce(updateInternalDimensionsWithOriginal, 1);
    window.addEventListener('resize', listener);

    return () => {
      window.removeEventListener('resize', listener);
    };
  }, [updateInternalDimensionsWithOriginal]);

  return (
    <Resizable
      enable={[
        'top',
        'left',
        'bottom',
        'right',
        'topLeft',
        'topRight',
        'bottomLeft',
        'bottomRight',
      ].reduce((acc: Record<string, boolean>, key: string) => {
        // Disable horizontal resizing for root node to maintain 100% width responsiveness
        if (
          isRootNode &&
          [
            'left',
            'right',
            'topLeft',
            'topRight',
            'bottomLeft',
            'bottomRight',
          ].includes(key)
        ) {
          acc[key] = false;
        } else {
          acc[key] = active && inNodeContext;
        }
        return acc;
      }, {})}
      className={cx([
        {
          'm-auto': isRootNode,
          flex: true,
        },
      ])}
      style={isRootNode ? { width: '100%', maxWidth: '100%' } : undefined}
      ref={(ref) => {
        if (ref) {
          resizable.current = ref;
          if (resizable.current.resizable) {
            connect(resizable.current.resizable);
          }
        }
      }}
      size={internalDimensions}
      onResizeStart={(e) => {
        updateInternalDimensionsInPx();
        e.preventDefault();
        e.stopPropagation();
        if (!resizable.current || !resizable.current.resizable) return;
        const dom = resizable.current.resizable;
        if (!dom) return;
        editingDimensions.current = {
          width: dom.getBoundingClientRect().width,
          height: dom.getBoundingClientRect().height,
        };
        isResizing.current = true;
      }}
      onResize={(_, __, ___, d: { width: number; height: number }) => {
        if (!resizable.current || !resizable.current.resizable) return;
        const dom = resizable.current.resizable;
        if (!dom || !editingDimensions.current) return;

        const dimensions = getUpdatedDimensions(d.width, d.height);
        if (!dimensions) return;

        let width: string | number = dimensions.width;
        let height: string | number = dimensions.height;
        const parentElement = dom.parentElement;

        if (isPercentage(String(nodeWidth)) && parentElement) {
          width =
            pxToPercent(width, getElementDimensions(parentElement).width) + '%';
        } else {
          width = `${width}px`;
        }

        if (isPercentage(String(nodeHeight)) && parentElement) {
          height =
            pxToPercent(
              height as number,
              getElementDimensions(parentElement).height,
            ) + '%';
        } else {
          height = `${height}px`;
        }

        if (
          isPercentage(String(width)) &&
          parentElement &&
          parentElement.style.width === 'auto'
        ) {
          const editWidth = editingDimensions.current.width;
          width =
            (typeof editWidth === 'number'
              ? editWidth
              : parseInt(String(editWidth), 10)) +
            d.width +
            'px';
        }

        if (
          isPercentage(String(height)) &&
          parentElement &&
          parentElement.style.height === 'auto'
        ) {
          const editHeight = editingDimensions.current.height;
          height =
            (typeof editHeight === 'number'
              ? editHeight
              : parseInt(String(editHeight), 10)) +
            d.height +
            'px';
        }

        setProp((prop: Record<string, unknown>) => {
          prop[propKey.width] = width;
          prop[propKey.height] = height;
        }, 500);
      }}
      onResizeStop={() => {
        isResizing.current = false;
        updateInternalDimensionsWithOriginal();
      }}
      {...props}
    >
      {children}
      {active && (
        <Indicators $bound={fillSpace === 'yes' ? parentDirection : false}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </Indicators>
      )}
    </Resizable>
  );
};
