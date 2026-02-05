import classNames from 'classnames';
import React from 'react';
import { styled } from 'styled-components';
import { ChevronDown } from 'lucide-react';

const SidebarItemDiv = styled.div<{ $visible?: boolean; $height?: string }>`
  height: ${(props) =>
    props.$visible && props.$height && props.$height !== 'full'
      ? `${props.$height}`
      : 'auto'};
  flex: ${(props) =>
    props.$visible && props.$height && props.$height === 'full'
      ? `1`
      : 'unset'};
  color: #545454;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const HeaderDiv = styled.div<{ $visible: boolean }>`
  color: #374151;
  height: 44px;
  padding: 12px 16px;
  background: ${(props) => (props.$visible ? '#f9fafb' : '#fff')};
  border-bottom: ${(props) => (props.$visible ? '1px solid #e5e7eb' : 'none')};
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;

  &:hover {
    background: #f3f4f6;
  }

  h2 {
    margin: 0;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #374151;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;

  svg {
    width: 16px;
    height: 16px;
    color: #6b7280;
    flex-shrink: 0;
  }
`;

const ChevronIcon = styled(ChevronDown)<{ $visible: boolean }>`
  width: 16px !important;
  height: 16px !important;
  color: #9ca3af !important;
  transition: transform 0.2s ease !important;
  transform: ${(props) =>
    props.$visible ? 'rotate(0deg)' : 'rotate(-90deg)'} !important;
  flex-shrink: 0 !important;
`;

const ContentDiv = styled.div`
  flex: 1;
  overflow-y: auto;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 3px;

    &:hover {
      background: #9ca3af;
    }
  }
`;

export type SidebarItemProps = {
  title: string;
  height?: string;
  icon: React.ReactNode;
  visible?: boolean;
  onChange?: (bool: boolean) => void;
  children?: React.ReactNode;
  className?: string;
};

export const SidebarItem: React.FC<SidebarItemProps> = ({
  visible,
  icon,
  title,
  children,
  height,
  onChange,
  className,
}) => {
  return (
    <SidebarItemDiv
      $visible={visible}
      $height={height}
      className={classNames('flex flex-col', className)}
    >
      <HeaderDiv
        $visible={!!visible}
        onClick={() => {
          if (onChange) onChange(!visible);
        }}
      >
        <HeaderLeft>
          {icon}
          <h2>{title}</h2>
        </HeaderLeft>
        <ChevronIcon $visible={!!visible} />
      </HeaderDiv>
      {visible ? <ContentDiv>{children}</ContentDiv> : null}
    </SidebarItemDiv>
  );
};
