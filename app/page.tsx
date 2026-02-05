'use client';

import { Editor, Element, Frame } from '@craftjs/core';
import { createTheme, ThemeProvider } from '@mui/material';
import React, { useState } from 'react';

import { RenderNode, Viewport } from '../components/editor';
import { STORAGE_KEY } from '../components/editor/storage';
import {
  Button,
  Container,
  CTASection,
  FeatureGrid,
  PageHeader,
  PricingTable,
  RichText,
  Text,
} from '../components/selectors';
import { Custom1, OnlyButtons } from '../components/selectors/Custom1';
import { Custom2, Custom2VideoDrop } from '../components/selectors/Custom2';
import { Custom3, Custom3BtnDrop } from '../components/selectors/Custom3';
import { Video } from '../components/selectors/Video';
import {
  Flexbox,
  Column,
  GridLayout,
  GridCell,
} from '../components/selectors/Grid';
import { Section } from '../components/selectors/Section';
import { Heading } from '../components/selectors/Heading';
import { List } from '../components/selectors/List';
import { Form } from '../components/selectors/Form';
import { Table } from '../components/selectors/Table';
import { Toggle } from '../components/selectors/Toggle';
import { Tabs } from '../components/selectors/Tabs';
import { FAQ } from '../components/selectors/FAQ';
import { Accordion } from '../components/selectors/Accordion';
import { Stats } from '../components/selectors/Stats';
import { Testimonials } from '../components/selectors/Testimonials';
import { Contact } from '../components/selectors/Contact';
import { HeroSection } from '@/components/selectors/HeroSection';
import { FooterSection } from '@/components/selectors/FooterSection';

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

  const [isClient, setIsClient] = useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div>Loading editor...</div>
      </div>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <div className="h-screen">
        <Editor
          resolver={{
            Container,
            Text,
            Custom1,
            Custom2,
            Custom2VideoDrop,
            Custom3,
            Custom3BtnDrop,
            OnlyButtons,
            Button,
            Video,
            PageHeader,
            HeroSection,
            FeatureGrid,
            PricingTable,
            CTASection,
            FooterSection,
            RichText,
            Flexbox,
            Grid: Flexbox, // Backward compatibility alias
            Column,
            GridLayout,
            GridCell,
            Section,
            Heading,
            List,
            Form,
            Table,
            Toggle,
            Tabs,
            FAQ,
            Accordion,
            Stats,
            Testimonials,
            Contact,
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
                padding={{
                  top: '48px',
                  right: '48px',
                  bottom: '48px',
                  left: '48px',
                }}
                custom={{ displayName: 'App' }}
              >
                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={{
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
                  }}
                  margin={{
                    top: '0px',
                    right: '0px',
                    bottom: '32px',
                    left: '0px',
                  }}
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
                  padding={{
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
                  }}
                  margin={{
                    top: '0px',
                    right: '0px',
                    bottom: '32px',
                    left: '0px',
                  }}
                  custom={{ displayName: 'HeroBlock' }}
                >
                  <HeroSection />
                </Element>

                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={{
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
                  }}
                  margin={{
                    top: '0px',
                    right: '0px',
                    bottom: '32px',
                    left: '0px',
                  }}
                  custom={{ displayName: 'FeatureBlock' }}
                >
                  <FeatureGrid />
                </Element>

                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={{
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
                  }}
                  margin={{
                    top: '0px',
                    right: '0px',
                    bottom: '32px',
                    left: '0px',
                  }}
                  custom={{ displayName: 'PricingBlock' }}
                >
                  <PricingTable />
                </Element>

                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={{
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
                  }}
                  margin={{
                    top: '0px',
                    right: '0px',
                    bottom: '32px',
                    left: '0px',
                  }}
                  custom={{ displayName: 'CTA' }}
                >
                  <CTASection />
                </Element>

                <Element
                  canvas
                  is={Container}
                  flexDirection="column"
                  width="100%"
                  height="auto"
                  padding={{
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
                  }}
                  margin={{
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
                  }}
                  custom={{ displayName: 'Footer' }}
                >
                  <FooterSection />
                </Element>
              </Element>
            </Frame>
          </Viewport>
        </Editor>
      </div>
    </ThemeProvider>
  );
}
