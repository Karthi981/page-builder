import { Element, useNode } from '@craftjs/core';
import React from 'react';

import { Button } from '../Button';
import { Container } from '../Container';

type Custom3BtnDropProps = {
  children?: React.ReactNode;
};

export const Custom3BtnDrop = ({ children }: Custom3BtnDropProps) => {
  const {
    connectors: { connect },
  } = useNode();
  return (
    <div
      ref={(dom) => {
        if (dom) connect(dom);
      }}
      className="w-full h-full"
    >
      {children}
    </div>
  );
};

Custom3BtnDrop.craft = {
  rules: {
    canMoveOut: (outgoingNodes: any[], self: any, helpers: any) => {
      const {
        data: { nodes },
      } = self;
      const btnNodes = nodes.filter(
        (id: any) => helpers(id).get().data.type === Button,
      );

      const outgoingButtonNodes = outgoingNodes.filter(
        (node: any) => node.data.type === Button,
      );

      if (outgoingButtonNodes.length < btnNodes.length) {
        return true;
      }

      return false;
    },
  },
};
type Custom3Props = Record<string, unknown>;

export const Custom3 = (props: Custom3Props) => {
  return (
    <Container {...props} className="overflow-hidden">
      <div className="w-full mb-4">
        <h2 className="text-center text-xs text-white">
          I must have at least 1 button
        </h2>
      </div>
      <Element canvas is={Custom3BtnDrop} id="wow">
        <Button background={{ r: 184, g: 247, b: 247, a: 1 }} />
      </Element>
    </Container>
  );
};

Custom3.craft = {
  ...Container.craft,
  displayName: 'Custom 3',
};
