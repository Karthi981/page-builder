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
  Star,
  CreditCard,
  Share2,
  SquareStack,
  Sparkles,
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
  FeatureCard,
  IconBox,
  PricingCard,
  SocialLinks,
  ButtonGroup,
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

const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 4px;
  margin-top: 16px;
  margin-bottom: 8px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #6b7280;
  border-bottom: 1px solid #e5e7eb;

  &:first-child {
    margin-top: 0;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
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
`;

type ToolboxItemWrapperProps = {
  title: string;
  icon: React.ReactNode;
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
        {/* ===== BASIC ===== */}
        <CategoryHeader>
          <Type size={14} />
          Basic
        </CategoryHeader>
        <CategoryGrid>
          <div
            ref={(ref) => {
              if (!ref) return;
              create(
                ref,
                <Element
                  canvas
                  is={Container}
                  background={{ r: 255, g: 255, b: 255, a: 1 }}
                  color={{ r: 0, g: 0, b: 0, a: 1 }}
                  height="auto"
                  width="100%"
                />,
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
                <Heading level="h2" text="Heading" fontSize="32px" />,
              );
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
                <Text
                  fontSize="16px"
                  textAlign="left"
                  text="Add your text here..."
                />,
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
              title="Rich Text Editor"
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
              create(ref, <Button text="Click Me" />);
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
        </CategoryGrid>

        {/* ===== LAYOUT ===== */}
        <CategoryHeader>
          <LayoutGrid size={14} />
          Layout
        </CategoryHeader>
        <CategoryGrid>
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
              title="Section - Main layout container"
              icon={
                <>
                  <LayoutGrid size={20} />
                  <span>Section</span>
                </>
              }
            />
          </div>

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
              title="Flexbox - Flexible row/column container"
              icon={
                <>
                  <Rows3 size={20} />
                  <span>Flexbox</span>
                </>
              }
            />
          </div>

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
              title="Grid - CSS Grid layout"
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
        </CategoryGrid>

        {/* ===== BUILDING BLOCKS ===== */}
        <CategoryHeader>
          <SquareStack size={14} />
          Building Blocks
        </CategoryHeader>
        <CategoryGrid>
          <div
            ref={(ref) => {
              if (!ref) return;
              create(ref, <FeatureCard />);
            }}
          >
            <ToolboxItemWrapper
              title="Feature Card"
              icon={
                <>
                  <Star size={20} />
                  <span>Feature Card</span>
                </>
              }
            />
          </div>

          <div
            ref={(ref) => {
              if (!ref) return;
              create(ref, <IconBox />);
            }}
          >
            <ToolboxItemWrapper
              title="Icon Box"
              icon={
                <>
                  <Sparkles size={20} />
                  <span>Icon Box</span>
                </>
              }
            />
          </div>

          <div
            ref={(ref) => {
              if (!ref) return;
              create(ref, <PricingCard />);
            }}
          >
            <ToolboxItemWrapper
              title="Pricing Card"
              icon={
                <>
                  <CreditCard size={20} />
                  <span>Pricing Card</span>
                </>
              }
            />
          </div>

          <div
            ref={(ref) => {
              if (!ref) return;
              create(ref, <SocialLinks />);
            }}
          >
            <ToolboxItemWrapper
              title="Social Links"
              icon={
                <>
                  <Share2 size={20} />
                  <span>Social Links</span>
                </>
              }
            />
          </div>

          <div
            ref={(ref) => {
              if (!ref) return;
              create(ref, <ButtonGroup />);
            }}
          >
            <ToolboxItemWrapper
              title="Button Group"
              icon={
                <>
                  <Pointer size={20} />
                  <span>Button Group</span>
                </>
              }
            />
          </div>
        </CategoryGrid>

        {/* ===== SECTIONS ===== */}
        <CategoryHeader>
          <Layout size={14} />
          Sections
        </CategoryHeader>
        <CategoryGrid>
          <div
            ref={(ref) => {
              if (!ref) return;
              create(
                ref,
                <Element is={HeroSection} canvas>
                  <Heading level="h1" text="Welcome to Our Platform" />
                  <Text text="Create stunning pages with our drag-and-drop builder. No coding required." />
                  <Element
                    is={Container}
                    canvas
                    flexDirection="row"
                    gap="12px"
                    padding={{
                      top: '20px',
                      right: '0px',
                      bottom: '0px',
                      left: '0px',
                    }}
                    background={{ r: 255, g: 255, b: 255, a: 0 }}
                  >
                    <Button text="Get Started" />
                    <Button text="Learn More" buttonStyle="outline" />
                  </Element>
                </Element>,
              );
            }}
          >
            <ToolboxItemWrapper
              title="Hero Section"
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
              title="Feature Grid"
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
              title="Pricing Table"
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
              create(
                ref,
                <Element is={CTASection} canvas>
                  <Heading
                    level="h2"
                    text="Ready to Get Started?"
                    fontSize="32px"
                  />
                  <Text text="Join thousands of satisfied customers and transform your workflow today." />
                  <Button text="Start Free Trial" />
                </Element>,
              );
            }}
          >
            <ToolboxItemWrapper
              title="CTA Section"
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
              create(
                ref,
                <Element is={FooterSection} canvas>
                  <Element
                    is={Container}
                    canvas
                    flexDirection="column"
                    gap="8px"
                    padding={{
                      top: '0px',
                      right: '0px',
                      bottom: '0px',
                      left: '0px',
                    }}
                    background={{ r: 255, g: 255, b: 255, a: 0 }}
                    width="200px"
                  >
                    <Heading level="h4" text="Company" fontSize="16px" />
                    <Text text="About Us" fontSize="14" />
                    <Text text="Careers" fontSize="14" />
                    <Text text="Contact" fontSize="14" />
                  </Element>
                  <Element
                    is={Container}
                    canvas
                    flexDirection="column"
                    gap="8px"
                    padding={{
                      top: '0px',
                      right: '0px',
                      bottom: '0px',
                      left: '0px',
                    }}
                    background={{ r: 255, g: 255, b: 255, a: 0 }}
                    width="200px"
                  >
                    <Heading level="h4" text="Resources" fontSize="16px" />
                    <Text text="Documentation" fontSize="14" />
                    <Text text="Blog" fontSize="14" />
                    <Text text="Support" fontSize="14" />
                  </Element>
                  <Element
                    is={Container}
                    canvas
                    flexDirection="column"
                    gap="8px"
                    padding={{
                      top: '0px',
                      right: '0px',
                      bottom: '0px',
                      left: '0px',
                    }}
                    background={{ r: 255, g: 255, b: 255, a: 0 }}
                    width="200px"
                  >
                    <Heading level="h4" text="Legal" fontSize="16px" />
                    <Text text="Privacy Policy" fontSize="14" />
                    <Text text="Terms of Service" fontSize="14" />
                  </Element>
                </Element>,
              );
            }}
          >
            <ToolboxItemWrapper
              title="Footer Section"
              icon={
                <>
                  <Layout size={20} />
                  <span>Footer</span>
                </>
              }
            />
          </div>
        </CategoryGrid>

        {/* ===== INTERACTIVE ===== */}
        <CategoryHeader>
          <ChevronDown size={14} />
          Interactive
        </CategoryHeader>
        <CategoryGrid>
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
        </CategoryGrid>

        {/* ===== DATA DISPLAY ===== */}
        <CategoryHeader>
          <TableIcon size={14} />
          Data Display
        </CategoryHeader>
        <CategoryGrid>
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
        </CategoryGrid>

        {/* ===== FORMS ===== */}
        <CategoryHeader>
          <FormInput size={14} />
          Forms
        </CategoryHeader>
        <CategoryGrid>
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
        </CategoryGrid>
      </ToolboxContent>
    </ToolboxDiv>
  );
};
