import { Element, useNode } from '@craftjs/core';
import React from 'react';

import { Container } from '../Container';
import { Video } from '../Video';

type Custom2VideoDropProps = {
  children?: React.ReactNode;
};

export const Custom2VideoDrop = ({ children }: Custom2VideoDropProps) => {
  const {
    connectors: { connect },
  } = useNode();
  return (
    <div
      ref={(dom) => {
        if (dom) connect(dom);
      }}
      className="flex-1 ml-5 h-full"
    >
      {children}
    </div>
  );
};
Custom2VideoDrop.craft = {
  rules: {
    canMoveIn: (nodes: any[], self: any, helper: any) => {
      return (
        nodes.every((node: any) => node.data.type === Video) &&
        helper(self.id).decendants().length === 0
      );
    },
  },
};
type Custom2Props = Record<string, unknown>;

export const Custom2 = (props: Custom2Props) => {
  return (
    <Container {...props} className="overflow-hidden">
      <div className="w-24">
        <h2 className="text-xs text-white">
          You can only drop
          <br />
          one video here.
        </h2>
      </div>
      <Element canvas is={Custom2VideoDrop} id="wow">
        <Video />
      </Element>
    </Container>
  );
};

Custom2.craft = {
  ...Container.craft,
  displayName: 'Custom 2',
};
