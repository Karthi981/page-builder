'use client';

import { useNode, useEditor } from '@craftjs/core';
import React, { useState, useEffect, useRef } from 'react';
import { styled } from 'styled-components';
import { Code, Eye, EyeOff } from 'lucide-react';

import { HTMLBlockSettings } from './HTMLBlockSettings';

export interface HTMLBlockProps {
  // Content
  htmlContent?: string;
  cssContent?: string;

  // Container Styles
  background?: { r: number; g: number; b: number; a: number };
  padding?: [number, number, number, number];
  margin?: [number, number, number, number];
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: { r: number; g: number; b: number; a: number };

  // Sizing
  width?: string;
  minHeight?: number;
}

const HTMLBlockWrapper = styled.div<{
  $background: string;
  $padding: string;
  $margin: string;
  $borderRadius: number;
  $borderWidth: number;
  $borderColor: string;
  $width: string;
  $minHeight: number;
}>`
  position: relative;
  width: ${({ $width }) => $width};
  min-height: ${({ $minHeight }) => $minHeight}px;
  background-color: ${({ $background }) => $background};
  padding: ${({ $padding }) => $padding};
  margin: ${({ $margin }) => $margin};
  border-radius: ${({ $borderRadius }) => $borderRadius}px;
  border: ${({ $borderWidth, $borderColor }) =>
    `${$borderWidth}px solid ${$borderColor}`};
`;

const EditorContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const EditorTabs = styled.div`
  display: flex;
  gap: 4px;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 8px;
  margin-bottom: 8px;
`;

const EditorTab = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background-color: ${({ $active }) => ($active ? '#3b82f6' : '#f3f4f6')};
  color: ${({ $active }) => ($active ? 'white' : '#4b5563')};
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ $active }) => ($active ? '#2563eb' : '#e5e7eb')};
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const CodeEditor = styled.textarea`
  width: 100%;
  min-height: 200px;
  padding: 12px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 13px;
  line-height: 1.5;
  color: #1f2937;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  resize: vertical;
  outline: none;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const PreviewLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: #6b7280;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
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
`;

export const HTMLBlock = (props: HTMLBlockProps) => {
  const {
    htmlContent = '<div class="custom-block">\n  <h3>Custom HTML Block</h3>\n  <p>Edit HTML and CSS in the settings panel.</p>\n</div>',
    cssContent = `.custom-block {\n  padding: 20px;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  border-radius: 8px;\n  color: white;\n}\n\n.custom-block h3 {\n  margin: 0 0 8px 0;\n  font-size: 18px;\n}\n\n.custom-block p {\n  margin: 0;\n  opacity: 0.9;\n}`,
    background = { r: 255, g: 255, b: 255, a: 0 },
    padding = [0, 0, 0, 0],
    margin = [0, 0, 0, 0],
    borderRadius = 0,
    borderWidth = 0,
    borderColor = { r: 229, g: 231, b: 235, a: 1 },
    width = '100%',
    minHeight = 100,
  } = props;

  const {
    connectors: { connect },
    setProp,
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const [activeTab, setActiveTab] = useState<'html' | 'css'>('html');
  const [showPreview, setShowPreview] = useState(true);
  const styleRef = useRef<HTMLStyleElement | null>(null);

  const toRgba = (color: { r: number; g: number; b: number; a: number }) =>
    `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;

  // Inject scoped CSS
  useEffect(() => {
    if (!styleRef.current) {
      styleRef.current = document.createElement('style');
      document.head.appendChild(styleRef.current);
    }
    styleRef.current.textContent = cssContent;

    return () => {
      if (styleRef.current) {
        styleRef.current.remove();
        styleRef.current = null;
      }
    };
  }, [cssContent]);

  return (
    <HTMLBlockWrapper
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      $background={toRgba(background)}
      $padding={`${padding[0]}px ${padding[1]}px ${padding[2]}px ${padding[3]}px`}
      $margin={`${margin[0]}px ${margin[1]}px ${margin[2]}px ${margin[3]}px`}
      $borderRadius={borderRadius}
      $borderWidth={borderWidth}
      $borderColor={toRgba(borderColor)}
      $width={width}
      $minHeight={minHeight}
    >
      {enabled ? (
        <EditorContainer>
          <EditorTabs>
            <EditorTab
              $active={activeTab === 'html'}
              onClick={() => setActiveTab('html')}
            >
              <Code /> HTML
            </EditorTab>
            <EditorTab
              $active={activeTab === 'css'}
              onClick={() => setActiveTab('css')}
            >
              <Code /> CSS
            </EditorTab>
            <EditorTab
              $active={showPreview}
              onClick={() => setShowPreview(!showPreview)}
              style={{ marginLeft: 'auto' }}
            >
              {showPreview ? <Eye /> : <EyeOff />}
              Preview
            </EditorTab>
          </EditorTabs>

          {activeTab === 'html' ? (
            <CodeEditor
              value={htmlContent}
              onChange={(e) => {
                setProp(
                  (prop: HTMLBlockProps) => (prop.htmlContent = e.target.value),
                  500,
                );
              }}
              placeholder="Enter your HTML code here..."
            />
          ) : (
            <CodeEditor
              value={cssContent}
              onChange={(e) => {
                setProp(
                  (prop: HTMLBlockProps) => (prop.cssContent = e.target.value),
                  500,
                );
              }}
              placeholder="Enter your CSS code here..."
            />
          )}

          {showPreview && (
            <>
              <PreviewLabel>
                <Eye size={12} /> Live Preview
              </PreviewLabel>
              <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
            </>
          )}
        </EditorContainer>
      ) : htmlContent ? (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      ) : (
        <EmptyState>
          <Code />
          <p>HTML Block - Add your custom HTML in editor mode</p>
        </EmptyState>
      )}
    </HTMLBlockWrapper>
  );
};

HTMLBlock.craft = {
  displayName: 'HTML Block',
  props: {
    htmlContent:
      '<div class="custom-block">\n  <h3>Custom HTML Block</h3>\n  <p>Edit HTML and CSS in the settings panel.</p>\n</div>',
    cssContent: `.custom-block {\n  padding: 20px;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  border-radius: 8px;\n  color: white;\n}\n\n.custom-block h3 {\n  margin: 0 0 8px 0;\n  font-size: 18px;\n}\n\n.custom-block p {\n  margin: 0;\n  opacity: 0.9;\n}`,
    background: { r: 255, g: 255, b: 255, a: 0 },
    padding: [0, 0, 0, 0],
    margin: [0, 0, 0, 0],
    borderRadius: 0,
    borderWidth: 0,
    borderColor: { r: 229, g: 231, b: 235, a: 1 },
    width: '100%',
    minHeight: 100,
  },
  related: {
    toolbar: HTMLBlockSettings,
  },
};
