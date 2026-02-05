import React from 'react';

import { ContainerSettings } from './ContainerSettings';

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
  fillSpace: string;
  width: string;
  height: string;
  padding: string[];
  margin: string[];
  marginTop: number;
  marginLeft: number;
  marginBottom: number;
  marginRight: number;
  shadow: number;
  children: React.ReactNode;
  radius: number;
  className?: string;
};

const defaultProps = {
  flexDirection: 'column',
  alignItems: 'flex-start',
  justifyContent: 'flex-start',
  fillSpace: 'no',
  padding: ['0', '0', '0', '0'],
  margin: ['0', '0', '0', '0'],
  background: { r: 255, g: 255, b: 255, a: 1 },
  color: { r: 0, g: 0, b: 0, a: 1 },
  backgroundImageUrl: '',
  backgroundImageSize: 'cover',
  backgroundImagePosition: 'center',
  backgroundImageRepeat: 'no-repeat',
  shadow: 0,
  radius: 0,
  width: '100%',
  height: 'auto',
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
    className,
    children,
  } = props;
  return (
    <Resizer
      className={className}
      propKey={{ width: 'width', height: 'height' }}
      style={{
        justifyContent,
        flexDirection,
        alignItems,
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
        padding:
          padding && Array.isArray(padding)
            ? `${padding[0]}px ${padding[1]}px ${padding[2]}px ${padding[3]}px`
            : '0',
        margin:
          margin && Array.isArray(margin)
            ? `${margin[0]}px ${margin[1]}px ${margin[2]}px ${margin[3]}px`
            : '0',
        boxShadow:
          shadow === 0
            ? 'none'
            : `0px 3px 100px ${shadow}px rgba(0, 0, 0, 0.13)`,
        borderRadius: `${radius}px`,
        flex: fillSpace === 'yes' ? 1 : 'unset',
      }}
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
