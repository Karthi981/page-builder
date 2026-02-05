import { Element, useNode } from '@craftjs/core';
import React from 'react';

import { Button } from '../Button';
import { Container } from '../Container';

type OnlyButtonsProps = {
  children?: React.ReactNode;
  [key: string]: unknown;
};

export const OnlyButtons = ({ children, ...props }: OnlyButtonsProps) => {
  const {
    connectors: { connect },
  } = useNode();
  return (
    <div
      title="only-buttons"
      ref={(dom) => {
        if (dom) connect(dom);
      }}
      className="w-full mt-5"
      {...props}
    >
      {children}
    </div>
  );
};

OnlyButtons.craft = {
  rules: {
    canMoveIn: (nodes: any[]) =>
      nodes.every((node: any) => node.data.type === Button),
  },
};

type Custom1Props = Record<string, unknown>;

export const Custom1 = (props: Custom1Props) => {
  return (
    <Container {...props}>
      <h2 className="text-lg px-10 py-5 text-white">
        I&apos;m a component that only accepts
        <br /> buttons.
      </h2>
      <Element canvas id="wow" is={OnlyButtons}>
        <Button />
        <Button
          buttonStyle="outline"
          color={{ r: 255, g: 255, b: 255, a: 1 }}
        />
      </Element>
    </Container>
  );
};

Custom1.craft = {
  ...Container.craft,
  displayName: 'Custom 1',
};
