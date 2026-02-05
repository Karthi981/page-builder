'use client';

import { useNode, useEditor } from '@craftjs/core';
import React from 'react';
import { styled } from 'styled-components';
import { ExternalLink, AlertCircle } from 'lucide-react';

import { IframeSettings } from './IframeSettings';

export interface IframeProps {
  // Source
  src?: string;

  // Sizing
  width?: string;
  height?: number;

  // Container Styles
  background?: { r: number; g: number; b: number; a: number };
  padding?: [number, number, number, number];
  margin?: [number, number, number, number];
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: { r: number; g: number; b: number; a: number };
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';

  // Iframe Options
  allowFullscreen?: boolean;
  loading?: 'eager' | 'lazy';
  sandbox?: string;
  title?: string;
}

const getShadow = (shadow: string) => {
  switch (shadow) {
    case 'sm':
      return '0 1px 2px 0 rgb(0 0 0 / 0.05)';
    case 'md':
      return '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)';
    case 'lg':
      return '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)';
    case 'xl':
      return '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)';
    default:
      return 'none';
  }
};

const IframeWrapper = styled.div<{
  $background: string;
  $padding: string;
  $margin: string;
  $borderRadius: number;
  $borderWidth: number;
  $borderColor: string;
  $shadow: string;
  $width: string;
}>`
  position: relative;
  width: ${({ $width }) => $width};
  background-color: ${({ $background }) => $background};
  padding: ${({ $padding }) => $padding};
  margin: ${({ $margin }) => $margin};
  border-radius: ${({ $borderRadius }) => $borderRadius}px;
  border: ${({ $borderWidth, $borderColor }) =>
    `${$borderWidth}px solid ${$borderColor}`};
  box-shadow: ${({ $shadow }) => $shadow};
  overflow: hidden;
`;

const StyledIframe = styled.iframe<{
  $height: number;
  $borderRadius: number;
  $enabled: boolean;
}>`
  width: 100%;
  height: ${({ $height }) => $height}px;
  border: none;
  border-radius: ${({ $borderRadius }) => $borderRadius}px;
  display: block;
  pointer-events: ${({ $enabled }) => ($enabled ? 'none' : 'auto')};
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background-color: #f9fafb;
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  color: #6b7280;
  text-align: center;
  min-height: 200px;

  svg {
    width: 40px;
    height: 40px;
    margin-bottom: 12px;
    opacity: 0.5;
  }

  p {
    margin: 0;
    font-size: 14px;
  }

  span {
    font-size: 12px;
    color: #9ca3af;
    margin-top: 8px;
  }
`;

const EditorOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: transparent;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  padding: 8px;
`;

const UrlBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(0, 0, 0, 0.75);
  color: white;
  font-size: 11px;
  border-radius: 6px;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  svg {
    width: 12px;
    height: 12px;
    flex-shrink: 0;
  }
`;

const ErrorState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  color: #dc2626;
  text-align: center;
  min-height: 200px;

  svg {
    width: 40px;
    height: 40px;
    margin-bottom: 12px;
  }

  p {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
  }

  span {
    font-size: 12px;
    color: #991b1b;
    margin-top: 8px;
  }
`;

const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const Iframe = (props: IframeProps) => {
  const {
    src = '',
    width = '100%',
    height = 400,
    background = { r: 255, g: 255, b: 255, a: 0 },
    padding = [0, 0, 0, 0],
    margin = [0, 0, 0, 0],
    borderRadius = 8,
    borderWidth = 1,
    borderColor = { r: 229, g: 231, b: 235, a: 1 },
    shadow = 'md',
    allowFullscreen = true,
    loading = 'lazy',
    sandbox = '',
    title = 'Embedded Content',
  } = props;

  const {
    connectors: { connect },
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const toRgba = (color: { r: number; g: number; b: number; a: number }) =>
    `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;

  const hasValidSrc = src && isValidUrl(src);

  return (
    <IframeWrapper
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      $background={toRgba(background)}
      $padding={`${padding[0]}px ${padding[1]}px ${padding[2]}px ${padding[3]}px`}
      $margin={`${margin[0]}px ${margin[1]}px ${margin[2]}px ${margin[3]}px`}
      $borderRadius={borderRadius}
      $borderWidth={borderWidth}
      $borderColor={toRgba(borderColor)}
      $shadow={getShadow(shadow)}
      $width={width}
    >
      {!src ? (
        <EmptyState>
          <ExternalLink />
          <p>Iframe Component</p>
          <span>Add a URL in the settings panel</span>
        </EmptyState>
      ) : !hasValidSrc ? (
        <ErrorState>
          <AlertCircle />
          <p>Invalid URL</p>
          <span>Please enter a valid URL (including http:// or https://)</span>
        </ErrorState>
      ) : (
        <>
          <StyledIframe
            src={src}
            title={title}
            $height={height}
            $borderRadius={borderRadius}
            $enabled={enabled}
            allowFullScreen={allowFullscreen}
            loading={loading}
            sandbox={sandbox || undefined}
          />
          {enabled && (
            <EditorOverlay>
              <UrlBadge>
                <ExternalLink />
                {src}
              </UrlBadge>
            </EditorOverlay>
          )}
        </>
      )}
    </IframeWrapper>
  );
};

Iframe.craft = {
  displayName: 'Iframe',
  props: {
    src: 'https://www.example.com',
    width: '100%',
    height: 400,
    background: { r: 255, g: 255, b: 255, a: 0 },
    padding: [0, 0, 0, 0],
    margin: [0, 0, 0, 0],
    borderRadius: 8,
    borderWidth: 1,
    borderColor: { r: 229, g: 231, b: 235, a: 1 },
    shadow: 'md',
    allowFullscreen: true,
    loading: 'lazy',
    sandbox: '',
    title: 'Embedded Content',
  },
  related: {
    toolbar: IframeSettings,
  },
};
