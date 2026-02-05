import { useEditor } from '@craftjs/core';
import { Tooltip } from '@mui/material';
import cx from 'classnames';
import React, { useState } from 'react';
import { styled } from 'styled-components';
import Image from 'next/image';
import { Monitor, Tablet, Smartphone } from 'lucide-react';

import Checkmark from '../../../public/icons/check.svg';
import Customize from '../../../public/icons/customize.svg';
import RedoSvg from '../../../public/icons/toolbox/redo.svg';
import UndoSvg from '../../../public/icons/toolbox/undo.svg';
import { STORAGE_KEY } from '../storage';
import { useResponsive, Breakpoint, BREAKPOINTS } from '../ResponsiveContext';

const HeaderDiv = styled.div`
  width: 100%;
  height: 45px;
  z-index: 99999;
  position: relative;
  padding: 0px 10px;
  background: #f5f5f5;
  display: flex;
`;

const Btn = styled.a`
  display: flex;
  align-items: center;
  padding: 5px 15px;
  border-radius: 3px;
  color: #111;
  font-size: 13px;
  border: 1px solid #d4d4d4;
  background: #ffffff;
  img {
    margin-right: 6px;
    width: 12px;
    height: 12px;
    filter: invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(7%)
      contrast(100%);
    opacity: 0.85;
  }
`;

const Item = styled.a<{ disabled?: boolean }>`
  margin-right: 10px;
  cursor: pointer;
  img {
    width: 20px;
    height: 20px;
    filter: invert(44%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(98%)
      contrast(92%);
  }
  ${(props) =>
    props.disabled &&
    `
    opacity:0.5;
    cursor: not-allowed;
  `}
`;

const BreakpointToggle = styled.div`
  display: flex;
  align-items: center;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 2px;
  margin-right: 16px;
`;

const BreakpointButton = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  background: ${({ $active }) => ($active ? '#3b82f6' : 'transparent')};
  color: ${({ $active }) => ($active ? '#fff' : '#64748b')};
  cursor: pointer;
  transition: all 0.15s ease;
  font-size: 11px;
  font-weight: 500;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: ${({ $active }) => ($active ? '#3b82f6' : '#f1f5f9')};
    color: ${({ $active }) => ($active ? '#fff' : '#374151')};
  }
`;

const BreakpointLabel = styled.span`
  font-size: 10px;
  color: #94a3b8;
  margin-left: 4px;
`;

export const Header = () => {
  const { enabled, canUndo, canRedo, actions, query } = useEditor(
    (state, query) => ({
      enabled: state.options.enabled,
      canUndo: query.history.canUndo(),
      canRedo: query.history.canRedo(),
      query,
    }),
  );
  const [saveMessage, setSaveMessage] = useState<string>('');
  const { currentBreakpoint, setBreakpoint } = useResponsive();

  const handleSave = () => {
    const serialized = query.serialize();
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    setSaveMessage('Saved to browser');
    setTimeout(() => setSaveMessage(''), 1800);
  };

  const handleLoad = () => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      actions.deserialize(stored);
      setSaveMessage('Loaded from browser');
      setTimeout(() => setSaveMessage(''), 1800);
    } else {
      setSaveMessage('No saved draft');
      setTimeout(() => setSaveMessage(''), 1800);
    }
  };

  const breakpointIcons: Record<Breakpoint, React.ReactNode> = {
    desktop: <Monitor />,
    tablet: <Tablet />,
    mobile: <Smartphone />,
  };

  return (
    <HeaderDiv className="header text-white transition w-full">
      <div className="items-center flex w-full px-4 justify-end gap-3">
        {enabled && (
          <div className="flex-1 flex items-center">
            <Tooltip title="Undo" placement="bottom">
              <Item disabled={!canUndo} onClick={() => actions.history.undo()}>
                <Image src={UndoSvg} alt="Undo" width={20} height={20} />
              </Item>
            </Tooltip>
            <Tooltip title="Redo" placement="bottom">
              <Item disabled={!canRedo} onClick={() => actions.history.redo()}>
                <Image src={RedoSvg} alt="Redo" width={20} height={20} />
              </Item>
            </Tooltip>

            <BreakpointToggle>
              {(['desktop', 'tablet', 'mobile'] as Breakpoint[]).map((bp) => (
                <Tooltip
                  key={bp}
                  title={`${bp.charAt(0).toUpperCase() + bp.slice(1)} (${BREAKPOINTS[bp].maxWidth ? `≤${BREAKPOINTS[bp].maxWidth}px` : '≥1025px'})`}
                  placement="bottom"
                >
                  <BreakpointButton
                    $active={currentBreakpoint === bp}
                    onClick={() => setBreakpoint(bp)}
                  >
                    {breakpointIcons[bp]}
                    {currentBreakpoint === bp && BREAKPOINTS[bp].label}
                  </BreakpointButton>
                </Tooltip>
              ))}
            </BreakpointToggle>

            {currentBreakpoint !== 'desktop' && (
              <BreakpointLabel>
                Preview: {BREAKPOINTS[currentBreakpoint].maxWidth}px
              </BreakpointLabel>
            )}
          </div>
        )}
        <div className="flex">
          {enabled && (
            <div className="flex gap-2 mr-3">
              <Btn className="transition cursor-pointer" onClick={handleLoad}>
                Load draft
              </Btn>
              <Btn className="transition cursor-pointer" onClick={handleSave}>
                Save draft
              </Btn>
            </div>
          )}
          <Btn
            className={cx([
              'transition cursor-pointer',
              {
                'bg-white text-green-700 border-green-300': enabled,
                'bg-white text-blue-700 border-blue-300': !enabled,
              },
            ])}
            onClick={() => {
              actions.setOptions((options) => (options.enabled = !enabled));
            }}
          >
            {enabled ? (
              <Image src={Checkmark} alt="Checkmark" width={12} height={12} />
            ) : (
              <Image src={Customize} alt="Customize" width={12} height={12} />
            )}
            {enabled ? 'Finish Editing' : 'Edit'}
          </Btn>
        </div>
        {saveMessage && (
          <div className="text-xs text-gray-600 ml-3">{saveMessage}</div>
        )}
      </div>
    </HeaderDiv>
  );
};
