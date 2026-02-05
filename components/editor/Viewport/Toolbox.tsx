import { Element, useEditor } from '@craftjs/core';
import { Tooltip } from '@mui/material';
import React from 'react';
import { styled } from 'styled-components';
import {
  Type,
  Play,
  Columns3,
  Heading1,
  List,
  FormInput,
  Table as TableIcon,
  ChevronDown,
  Folder as TabsIcon,
  HelpCircle,
  TrendingUp,
  MessageSquare,
  Mail,
  MoreVertical,
  Layout,
  Zap,
  Pointer,
  LayoutGrid,
  Rows3,
  Box,
  Grid3x3,
  CreditCard,
  Image,
  Code,
  Globe,
} from 'lucide-react';

import {
  Button,
  CTASection,
  FeatureGrid,
  FooterSection,
  HeroSection,
  PageHeader,
  PricingTable,
  RichText,
  Text,
  Video,
} from '../../selectors';
import { Container } from '../../selectors/Container';
import { Flexbox, Column, GridLayout } from '../../selectors/Grid';
import { Section } from '../../selectors/Section';
import { Heading } from '../../selectors/Heading';
import { List as ListComponent } from '../../selectors/List';
import { Form } from '../../selectors/Form';
import { Table } from '../../selectors/Table';
import { Toggle } from '../../selectors/Toggle';
import { Tabs } from '../../selectors/Tabs';
import { FAQ } from '../../selectors/FAQ';
import { Accordion } from '../../selectors/Accordion';
import { Stats } from '../../selectors/Stats';
import { Testimonials } from '../../selectors/Testimonials';
import { Contact } from '../../selectors/Contact';
import { Card } from '../../selectors/Card';
import { Carousel } from '../../selectors/Carousel';
import { HTMLBlock } from '../../selectors/HTMLBlock';
import { Iframe } from '../../selectors/Iframe';

const ToolboxDiv = styled.div<{ $enabled: boolean }>`
  transition: 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  ${(props) => (!props.$enabled ? `width: 0;` : '')}
  ${(props) => (!props.$enabled ? `opacity: 0;` : '')}
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
  border-right: 1px solid #e5e7eb;
`;

const ToolboxHeader = styled.div`
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;

  h3 {
    margin: 0;
    font-size: 12px;
    font-weight: 700;
    color: #1f2937;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

const ToolboxContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  align-content: start;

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

const ToolboxItem = styled.div`
  display: flex;
  align-items: stretch;
`;

const ToolboxItemButton = styled.button`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 8px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fff;
  cursor: move;
  transition: all 0.2s ease;
  font-size: 10px;
  color: #4b5563;
  font-weight: 500;
  text-align: center;
  word-break: break-word;

  &:hover {
    background: #f3f4f6;
    border-color: #3880ff;
    color: #3880ff;
    box-shadow: 0 2px 8px rgba(56, 128, 255, 0.1);
  }

  &:active {
    background: #e3f2fd;
    border-color: #3880ff;
  }

  svg {
    width: 20px;
    height: 20px;
  }

  img {
    width: 20px;
    height: 20px;
    filter: invert(44%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(98%)
      contrast(92%);
  }
`;

type ToolboxItemWrapperProps = {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

const ToolboxItemWrapper: React.FC<ToolboxItemWrapperProps> = ({
  title,
  icon,
}) => {
  return (
    <Tooltip title={title} placement="top">
      <ToolboxItem>
        <ToolboxItemButton>{icon}</ToolboxItemButton>
      </ToolboxItem>
    </Tooltip>
  );
};

export const Toolbox = () => {
  const {
    enabled,
    connectors: { create },
  } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  return (
    <ToolboxDiv
      $enabled={enabled && enabled}
      className="toolbox transition h-full flex flex-col"
    >
      <ToolboxHeader>
        <h3>Components</h3>
      </ToolboxHeader>

      <ToolboxContent>
        {/* Basic */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(
              ref,
              <Element
                canvas
                is={Container}
                background={{ r: 78, g: 78, b: 78, a: 1 }}
                color={{ r: 0, g: 0, b: 0, a: 1 }}
                height="300px"
                width="300px"
              ></Element>,
            );
          }}
        >
          <ToolboxItemWrapper
            title="Container"
            icon={
              <>
                <Box size={20} />
                <span>Container</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(
              ref,
              <Text fontSize="12" textAlign="left" text="Hi there" />,
            );
          }}
        >
          <ToolboxItemWrapper
            title="Text"
            icon={
              <>
                <Type size={20} />
                <span>Text</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <RichText />);
          }}
        >
          <ToolboxItemWrapper
            title="Rich Text"
            icon={
              <>
                <Type size={20} />
                <span>Rich Text</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Button />);
          }}
        >
          <ToolboxItemWrapper
            title="Button"
            icon={
              <>
                <Pointer size={20} />
                <span>Button</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Video />);
          }}
        >
          <ToolboxItemWrapper
            title="Video"
            icon={
              <>
                <Play size={20} />
                <span>Video</span>
              </>
            }
          />
        </div>

        {/* Layout - Section is the primary layout component (Elementor-like) */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(
              ref,
              <Element
                canvas
                is={Section}
                contentWidth="full"
                minHeight={100}
              />,
            );
          }}
        >
          <ToolboxItemWrapper
            title="Section - Main layout container like Elementor. Choose column structure in settings."
            icon={
              <>
                <LayoutGrid size={20} />
                <span>Section</span>
              </>
            }
          />
        </div>

        {/* Row - alternative layout component */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(
              ref,
              <Element
                canvas
                is={Flexbox}
                gap={16}
                width="100%"
                minHeight="100px"
              />,
            );
          }}
        >
          <ToolboxItemWrapper
            title="Flexbox - Flexible container with row/column direction"
            icon={
              <>
                <Rows3 size={20} />
                <span>Flexbox</span>
              </>
            }
          />
        </div>

        {/* CSS Grid Layout */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(
              ref,
              <Element
                canvas
                is={GridLayout}
                columns={3}
                rows={1}
                gap={16}
                width="100%"
                minHeight="150px"
              />,
            );
          }}
        >
          <ToolboxItemWrapper
            title="Grid - CSS Grid layout with equal cells like Elementor"
            icon={
              <>
                <Grid3x3 size={20} />
                <span>Grid</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(
              ref,
              <Element canvas is={Column} width="50%" minHeight="100px" />,
            );
          }}
        >
          <ToolboxItemWrapper
            title="Column"
            icon={
              <>
                <Columns3 size={20} />
                <span>Column</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Heading level="h2" text="Heading" />);
          }}
        >
          <ToolboxItemWrapper
            title="Heading"
            icon={
              <>
                <Heading1 size={20} />
                <span>Heading</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(
              ref,
              <ListComponent
                listType="ul"
                items={['Item 1', 'Item 2', 'Item 3']}
              />,
            );
          }}
        >
          <ToolboxItemWrapper
            title="List"
            icon={
              <>
                <List size={20} />
                <span>List</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Form layout="vertical" gap={16} />);
          }}
        >
          <ToolboxItemWrapper
            title="Form"
            icon={
              <>
                <FormInput size={20} />
                <span>Form</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Table rows={3} cols={3} />);
          }}
        >
          <ToolboxItemWrapper
            title="Table"
            icon={
              <>
                <TableIcon size={20} />
                <span>Table</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Toggle />);
          }}
        >
          <ToolboxItemWrapper
            title="Toggle"
            icon={
              <>
                <ChevronDown size={20} />
                <span>Toggle</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Tabs />);
          }}
        >
          <ToolboxItemWrapper
            title="Tabs"
            icon={
              <>
                <TabsIcon size={20} />
                <span>Tabs</span>
              </>
            }
          />
        </div>

        {/* Sections */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <PageHeader />);
          }}
        >
          <ToolboxItemWrapper
            title="Page Header"
            icon={
              <>
                <Layout size={20} />
                <span>Header</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <HeroSection />);
          }}
        >
          <ToolboxItemWrapper
            title="Hero"
            icon={
              <>
                <Zap size={20} />
                <span>Hero</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <FeatureGrid />);
          }}
        >
          <ToolboxItemWrapper
            title="Features"
            icon={
              <>
                <Grid3x3 size={20} />
                <span>Features</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <PricingTable />);
          }}
        >
          <ToolboxItemWrapper
            title="Pricing"
            icon={
              <>
                <TrendingUp size={20} />
                <span>Pricing</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <CTASection />);
          }}
        >
          <ToolboxItemWrapper
            title="CTA"
            icon={
              <>
                <Zap size={20} />
                <span>CTA</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <FooterSection />);
          }}
        >
          <ToolboxItemWrapper
            title="Footer"
            icon={
              <>
                <Layout size={20} />
                <span>Footer</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <FAQ />);
          }}
        >
          <ToolboxItemWrapper
            title="FAQ"
            icon={
              <>
                <HelpCircle size={20} />
                <span>FAQ</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Accordion />);
          }}
        >
          <ToolboxItemWrapper
            title="Accordion"
            icon={
              <>
                <MoreVertical size={20} />
                <span>Accordion</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Stats />);
          }}
        >
          <ToolboxItemWrapper
            title="Stats"
            icon={
              <>
                <TrendingUp size={20} />
                <span>Stats</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Testimonials />);
          }}
        >
          <ToolboxItemWrapper
            title="Testimonials"
            icon={
              <>
                <MessageSquare size={20} />
                <span>Testimonials</span>
              </>
            }
          />
        </div>

        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Contact title="Contact Us" />);
          }}
        >
          <ToolboxItemWrapper
            title="Contact Form"
            icon={
              <>
                <Mail size={20} />
                <span>Contact</span>
              </>
            }
          />
        </div>

        {/* Card Component */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Card />);
          }}
        >
          <ToolboxItemWrapper
            title="Card - Image, title, description and button with hover effects"
            icon={
              <>
                <CreditCard size={20} />
                <span>Card</span>
              </>
            }
          />
        </div>

        {/* Image Carousel */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Carousel type="image" />);
          }}
        >
          <ToolboxItemWrapper
            title="Image Carousel - Autoplay image slideshow"
            icon={
              <>
                <Image size={20} />
                <span>Image Carousel</span>
              </>
            }
          />
        </div>

        {/* Card Carousel */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Carousel type="card" />);
          }}
        >
          <ToolboxItemWrapper
            title="Card Carousel - Slideshow with cards"
            icon={
              <>
                <LayoutGrid size={20} />
                <span>Card Carousel</span>
              </>
            }
          />
        </div>

        {/* HTML Block */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <HTMLBlock />);
          }}
        >
          <ToolboxItemWrapper
            title="HTML Block - Custom HTML and CSS"
            icon={
              <>
                <Code size={20} />
                <span>HTML</span>
              </>
            }
          />
        </div>

        {/* Iframe */}
        <div
          ref={(ref) => {
            if (!ref) return;
            create(ref, <Iframe />);
          }}
        >
          <ToolboxItemWrapper
            title="Iframe - Embed external content"
            icon={
              <>
                <Globe size={20} />
                <span>Iframe</span>
              </>
            }
          />
        </div>
      </ToolboxContent>
    </ToolboxDiv>
  );
};
