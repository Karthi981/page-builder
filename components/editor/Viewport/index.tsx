import { useEditor } from '@craftjs/core';
import cx from 'classnames';
import React, { useEffect } from 'react';
import { styled } from 'styled-components';

import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Toolbox } from './Toolbox';
import {
  ResponsiveProvider,
  useResponsive,
  BREAKPOINTS,
} from '../ResponsiveContext';

const CanvasWrapper = styled.div<{
  $maxWidth: number | null;
  $enabled: boolean;
}>`
  width: ${({ $maxWidth }) => ($maxWidth ? `${$maxWidth}px` : '100%')};
  margin: 0 auto;
  transition: width 0.3s ease;
  background: ${({ $enabled }) => ($enabled ? '#fff' : 'transparent')};
  min-height: calc(100vh - 100px);
  box-shadow: ${({ $enabled, $maxWidth }) =>
    $enabled && $maxWidth ? '0 0 20px rgba(0,0,0,0.1)' : 'none'};
`;

const CanvasContainer = styled.div`
  position: relative;
  width: 100%;
  
  /* Force all direct children to respect canvas width */
  & > * {
    max-width: 100% !important;
    box-sizing: border-box;
  }
`;

const ViewportInner: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const {
    enabled,
    connectors,
    actions: { setOptions },
  } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const { currentBreakpoint } = useResponsive();
  const maxWidth = BREAKPOINTS[currentBreakpoint].maxWidth;

  useEffect(() => {
    if (!window) {
      return;
    }

    window.requestAnimationFrame(() => {
      // Notify doc site
      window.parent.postMessage(
        {
          LANDING_PAGE_LOADED: true,
        },
        '*',
      );

      setTimeout(() => {
        setOptions((options) => {
          options.enabled = true;
        });
      }, 200);
    });
  }, [setOptions]);

  return (
    <div className="viewport">
      <div
        className={cx(['flex h-full overflow-hidden flex-row w-full fixed'])}
      >
        <Toolbox />
        <div className="page-container flex flex-1 h-full flex-col">
          <Header />
          <div
            className={cx([
              'craftjs-renderer flex-1 h-full w-full transition pb-8',
              {
                'bg-renderer-gray': enabled,
              },
            ])}
            style={{
              background: enabled ? '#f5f5f5' : '#ffffff',
              overflowY: 'auto',
              overflowX: 'hidden',
            }}
            ref={(ref) => {
              if (!ref) return;
              connectors.hover(ref, '');
            }}
          >
            <div className="relative flex-col flex items-center pt-8 pb-8">
              <CanvasWrapper $maxWidth={maxWidth} $enabled={enabled}>
                <CanvasContainer>{children}</CanvasContainer>
              </CanvasWrapper>
            </div>
          </div>
        </div>
        <Sidebar />
      </div>
    </div>
  );
};

export const Viewport: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <ResponsiveProvider>
      <ViewportInner>{children}</ViewportInner>
    </ResponsiveProvider>
  );
};
