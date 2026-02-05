import React from 'react';

import { ContainerSettings } from './ContainerSettings';
import { AdvancedSettings } from '../../editor/PropertyControls';

import { Resizer } from '../Resizer';

export type ContainerProps = {
  background: Record<'r' | 'g' | 'b' | 'a', number>;
  color: Record<'r' | 'g' | 'b' | 'a', number>;
  backgroundImageUrl: string;
  backgroundImageSize: string;
  backgroundImagePosition: string;
  backgroundImageRepeat: string;
  flexDirection: string;
  alignItems: string;
  justifyContent: string;
  gap: string;
  fillSpace: string;
  width: string;
  height: string;
  minHeight: string;
  maxWidth: string;
  padding: { top: string; right: string; bottom: string; left: string };
  margin: { top: string; right: string; bottom: string; left: string };
  shadow: number;
  children: React.ReactNode;
  radius: string;
  overflow: 'visible' | 'hidden' | 'scroll' | 'auto';
  position: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
  className?: string;
  advanced?: AdvancedSettings;
};

const defaultProps: Partial<ContainerProps> = {
  flexDirection: 'column',
  alignItems: 'flex-start',
  justifyContent: 'flex-start',
  gap: '0px',
  fillSpace: 'no',
  padding: { top: '20px', right: '20px', bottom: '20px', left: '20px' },
  margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
  background: { r: 255, g: 255, b: 255, a: 1 },
  color: { r: 0, g: 0, b: 0, a: 1 },
  backgroundImageUrl: '',
  backgroundImageSize: 'cover',
  backgroundImagePosition: 'center',
  backgroundImageRepeat: 'no-repeat',
  shadow: 0,
  radius: '0px',
  width: '100%',
  height: 'auto',
  minHeight: 'auto',
  maxWidth: 'none',
  overflow: 'visible',
  position: 'relative',
  advanced: {
    opacity: 100,
    zIndex: 0,
    customClasses: '',
    anchorId: '',
    customCSS: '',
  },
};

export const Container = (props: Partial<ContainerProps>) => {
  props = {
    ...defaultProps,
    ...props,
  };
  const {
    flexDirection,
    alignItems,
    justifyContent,
    gap,
    fillSpace,
    background,
    color,
    backgroundImageUrl,
    backgroundImageSize,
    backgroundImagePosition,
    backgroundImageRepeat,
    padding,
    margin,
    shadow,
    radius,
    minHeight,
    maxWidth,
    overflow,
    position,
    className,
    children,
    advanced,
  } = props;

  const paddingStyle = padding
    ? `${padding.top} ${padding.right} ${padding.bottom} ${padding.left}`
    : '20px';
  const marginStyle = margin
    ? `${margin.top} ${margin.right} ${margin.bottom} ${margin.left}`
    : '0';

  return (
    <Resizer
      className={className}
      propKey={{ width: 'width', height: 'height' }}
      style={{
        display: 'flex',
        justifyContent,
        flexDirection: flexDirection as React.CSSProperties['flexDirection'],
        alignItems,
        gap: gap || '0px',
        backgroundColor: background
          ? `rgba(${Object.values(background)})`
          : 'transparent',
        backgroundImage: backgroundImageUrl
          ? `url("${backgroundImageUrl}")`
          : 'none',
        backgroundSize: backgroundImageSize || 'cover',
        backgroundPosition: backgroundImagePosition || 'center',
        backgroundRepeat: backgroundImageRepeat || 'no-repeat',
        color: color ? `rgba(${Object.values(color)})` : 'inherit',
        padding: paddingStyle,
        margin: marginStyle,
        boxShadow:
          shadow === 0
            ? 'none'
            : `0px 3px 100px ${shadow}px rgba(0, 0, 0, 0.13)`,
        borderRadius: radius || '0px',
        flex: fillSpace === 'yes' ? 1 : 'unset',
        minHeight: minHeight || 'auto',
        maxWidth: maxWidth || 'none',
        overflow: overflow || 'visible',
        position: position || 'relative',
        opacity: (advanced?.opacity ?? 100) / 100,
        zIndex: advanced?.zIndex ?? 'auto',
      }}
      id={advanced?.anchorId || undefined}
    >
      {children}
    </Resizer>
  );
};

Container.craft = {
  displayName: 'Container',
  props: defaultProps,
  rules: {
    canDrag: () => true,
  },
  related: {
    toolbar: ContainerSettings,
  },
};
