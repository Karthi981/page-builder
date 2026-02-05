'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from 'react';

// Breakpoint types
export type Breakpoint = 'desktop' | 'tablet' | 'mobile';

export interface BreakpointConfig {
  name: Breakpoint;
  label: string;
  icon: string;
  maxWidth: number | null; // null means no max (100%)
  minWidth: number;
}

// Breakpoint configurations matching common standards
export const BREAKPOINTS: Record<Breakpoint, BreakpointConfig> = {
  desktop: {
    name: 'desktop',
    label: 'Desktop',
    icon: 'Monitor',
    maxWidth: null, // Full width
    minWidth: 1025,
  },
  tablet: {
    name: 'tablet',
    label: 'Tablet',
    icon: 'Tablet',
    maxWidth: 768,
    minWidth: 481,
  },
  mobile: {
    name: 'mobile',
    label: 'Mobile',
    icon: 'Smartphone',
    maxWidth: 375,
    minWidth: 0,
  },
};

// Responsive value type - desktop is base, tablet/mobile inherit unless specified
export interface ResponsiveValue<T> {
  desktop: T;
  tablet?: T;
  mobile?: T;
}

// Helper to get responsive value for current breakpoint with inheritance
export function getResponsiveValue<T>(
  value: T | ResponsiveValue<T>,
  breakpoint: Breakpoint,
): T {
  // If it's not a responsive object, return as-is
  if (value === null || value === undefined) return value;
  if (typeof value !== 'object' || !('desktop' in (value as object))) {
    return value as T;
  }

  const responsiveValue = value as ResponsiveValue<T>;

  // Inheritance chain: mobile -> tablet -> desktop
  switch (breakpoint) {
    case 'mobile':
      return (
        responsiveValue.mobile ??
        responsiveValue.tablet ??
        responsiveValue.desktop
      );
    case 'tablet':
      return responsiveValue.tablet ?? responsiveValue.desktop;
    case 'desktop':
    default:
      return responsiveValue.desktop;
  }
}

// Helper to create responsive value
export function createResponsiveValue<T>(
  desktop: T,
  tablet?: T,
  mobile?: T,
): ResponsiveValue<T> {
  return { desktop, tablet, mobile };
}

// Helper to check if a value has responsive overrides
export function hasResponsiveOverride<T>(
  value: T | ResponsiveValue<T>,
  breakpoint: Breakpoint,
): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value !== 'object' || !('desktop' in (value as object)))
    return false;

  const responsiveValue = value as ResponsiveValue<T>;

  switch (breakpoint) {
    case 'mobile':
      return responsiveValue.mobile !== undefined;
    case 'tablet':
      return responsiveValue.tablet !== undefined;
    default:
      return true; // Desktop always has a value
  }
}

// Context type
interface ResponsiveContextType {
  currentBreakpoint: Breakpoint;
  setBreakpoint: (breakpoint: Breakpoint) => void;
  previewWidth: number | null;
  getBreakpointConfig: (breakpoint: Breakpoint) => BreakpointConfig;
  isResponsive: boolean; // Whether responsive mode is active (not desktop)
}

const ResponsiveContext = createContext<ResponsiveContextType | null>(null);

// Provider component
interface ResponsiveProviderProps {
  children: ReactNode;
}

export function ResponsiveProvider({ children }: ResponsiveProviderProps) {
  const [currentBreakpoint, setCurrentBreakpoint] =
    useState<Breakpoint>('desktop');

  const setBreakpoint = useCallback((breakpoint: Breakpoint) => {
    setCurrentBreakpoint(breakpoint);
  }, []);

  const getBreakpointConfig = useCallback((breakpoint: Breakpoint) => {
    return BREAKPOINTS[breakpoint];
  }, []);

  const previewWidth = BREAKPOINTS[currentBreakpoint].maxWidth;
  const isResponsive = currentBreakpoint !== 'desktop';

  return (
    <ResponsiveContext.Provider
      value={{
        currentBreakpoint,
        setBreakpoint,
        previewWidth,
        getBreakpointConfig,
        isResponsive,
      }}
    >
      {children}
    </ResponsiveContext.Provider>
  );
}

// Hook to use responsive context
export function useResponsive() {
  const context = useContext(ResponsiveContext);
  if (!context) {
    throw new Error('useResponsive must be used within a ResponsiveProvider');
  }
  return context;
}

// Hook to get value for current breakpoint
export function useResponsiveValue<T>(value: T | ResponsiveValue<T>): T {
  const { currentBreakpoint } = useResponsive();
  return getResponsiveValue(value, currentBreakpoint);
}
