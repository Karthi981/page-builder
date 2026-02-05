'use client';

import { Editor, Element, Frame } from '@craftjs/core';
import { createTheme, ThemeProvider } from '@mui/material';
import React, { useState } from 'react';

import { RenderNode, Viewport } from '../components/editor';
import { STORAGE_KEY } from '../components/editor/storage';
import * as selectors from '../components/selectors';
import { Custom1, OnlyButtons } from '../components/selectors/Custom1';
import { Custom2, Custom2VideoDrop } from '../components/selectors/Custom2';
import { Custom3, Custom3BtnDrop } from '../components/selectors/Custom3';
import { Flexbox } from '../components/selectors/Grid';

const { Container, PageHeader } = selectors;

const theme = createTheme({
  typography: {
    fontFamily: [
      'acumin-pro',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
});

export default function Home() {
  const [initialData] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(STORAGE_KEY);
  });

  return (
    <ThemeProvider theme={theme}>
      <div className="h-screen">
        <Editor
          resolver={{
            // All standard selectors (Container, Text, Button, Card, Carousel, HTMLBlock, Iframe, etc.)
            ...selectors,
            // Custom/demo components not exported from the selectors barrel
            Custom1,
            Custom2,
            Custom2VideoDrop,
            Custom3,
            Custom3BtnDrop,
            OnlyButtons,
            // Ensure legacy Grid alias still works
            Grid: Flexbox,
          }}
          enabled={false}
          onRender={RenderNode}
        >
          <Viewport>
            <Frame
              key={initialData ? 'loaded' : 'default'}
              data={initialData || undefined}
            >
              <Element
                canvas
                is={Container}
                width="100%"
                height="auto"
                background={{ r: 248, g: 250, b: 252, a: 1 }}
                padding={['48', '48', '48', '48']}
                custom={{ displayName: 'App' }}
              >
                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={['0', '0', '0', '0']}
                  margin={['0', '0', '32', '0']}
                  custom={{ displayName: 'HeaderBlock' }}
                >
                  <PageHeader />
                </Element>

                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={['0', '0', '0', '0']}
                  margin={['0', '0', '32', '0']}
                  custom={{ displayName: 'HeroBlock' }}
                >
                  <selectors.HeroSection />
                </Element>

                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={['0', '0', '0', '0']}
                  margin={['0', '0', '32', '0']}
                  custom={{ displayName: 'FeatureBlock' }}
                >
                  <selectors.FeatureGrid />
                </Element>

                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={['0', '0', '0', '0']}
                  margin={['0', '0', '32', '0']}
                  custom={{ displayName: 'PricingBlock' }}
                >
                  <selectors.PricingTable />
                </Element>

                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={['0', '0', '0', '0']}
                  margin={['0', '0', '32', '0']}
                  custom={{ displayName: 'CTA' }}
                >
                  <selectors.CTASection />
                </Element>

                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={['0', '0', '0', '0']}
                  margin={['0', '0', '0', '0']}
                  custom={{ displayName: 'Footer' }}
                >
                  <selectors.FooterSection />
                </Element>
              </Element>
            </Frame>
          </Viewport>
        </Editor>
      </div>
    </ThemeProvider>
  );
}
