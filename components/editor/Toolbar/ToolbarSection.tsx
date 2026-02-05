import { useNode } from '@craftjs/core';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Grid,
} from '@mui/material';
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { styled } from 'styled-components';

const StyledAccordion = styled(Accordion)`
  background: transparent !important;
  box-shadow: none !important;
  border-top: 1px solid #e5e7eb !important;
  margin: 0 !important;
  padding: 0 !important;

  &:first-of-type {
    border-top: none !important;
  }

  &.Mui-expanded {
    margin: 0 !important;
  }

  &:before {
    display: none !important;
  }
`;

const StyledAccordionSummary = styled(AccordionSummary)`
  padding: 12px 16px !important;
  min-height: 40px !important;
  background: #fafafa !important;

  &:hover {
    background: #f3f4f6 !important;
  }

  .MuiAccordionSummary-content {
    margin: 0 !important;
  }
`;

const StyledAccordionDetails = styled(AccordionDetails)`
  padding: 16px !important;
  background: #fff !important;
`;

type ToolbarSectionProps = {
  title: string;
  props?: string[];
  summary?: (props: Record<string, unknown>) => string | React.ReactElement;
  children: React.ReactNode;
};

export const ToolbarSection = ({
  title,
  props,
  summary,
  children,
}: ToolbarSectionProps) => {
  const { nodeProps } = useNode((node) => ({
    nodeProps:
      (props &&
        props.reduce((res: Record<string, unknown>, key: string) => {
          res[key] = node.data.props[key] || null;
          return res;
        }, {})) ||
      undefined,
  }));
  return (
    <StyledAccordion
      defaultExpanded
      sx={{
        background: 'transparent',
        boxShadow: 'none',
      }}
    >
      <StyledAccordionSummary expandIcon={<ChevronDown size={16} />}>
        <div className="flex-1 flex items-center justify-between">
          <h5 className="text-xs font-semibold text-gray-700 uppercase">
            {title}
          </h5>
          {summary && props && nodeProps && (
            <span className="text-xs text-gray-500">
              {summary(
                props.reduce((acc: Record<string, unknown>, key: string) => {
                  acc[key] = nodeProps[key];
                  return acc;
                }, {}),
              )}
            </span>
          )}
        </div>
      </StyledAccordionSummary>
      <StyledAccordionDetails>
        <Grid container spacing={2}>
          {children}
        </Grid>
      </StyledAccordionDetails>
    </StyledAccordion>
  );
};
