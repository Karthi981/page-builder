import React from 'react';

import { ToolbarItem, ToolbarSection } from '../../editor';

export const FooterSectionSettings = () => {
  return (
    <>
      <ToolbarSection title="Brand" props={['brand', 'tagline']}>
        <ToolbarItem full propKey="brand" type="text" label="Brand" />
        <ToolbarItem full propKey="tagline" type="text" label="Tagline" />
      </ToolbarSection>
      <ToolbarSection title="Links" props={['linkOne', 'linkTwo', 'linkThree']}>
        <ToolbarItem full propKey="linkOne" type="text" label="Link 1" />
        <ToolbarItem full propKey="linkTwo" type="text" label="Link 2" />
        <ToolbarItem full propKey="linkThree" type="text" label="Link 3" />
      </ToolbarSection>
      <ToolbarSection title="Footer note" props={['note']}>
        <ToolbarItem full propKey="note" type="text" label="Note" />
      </ToolbarSection>

      <ToolbarSection
        title="Style"
        props={['background', 'borderColor', 'padding']}
      >
        <ToolbarItem full propKey="background" type="bg" label="Background" />
        <ToolbarItem full propKey="borderColor" type="color" label="Border" />
        <ToolbarItem full propKey="padding" type="slider" label="Padding" />
      </ToolbarSection>

      <ToolbarSection
        title="Colors"
        props={['headingColor', 'textColor', 'linkColor', 'noteColor']}
      >
        <ToolbarItem full propKey="headingColor" type="color" label="Heading" />
        <ToolbarItem full propKey="textColor" type="color" label="Text" />
        <ToolbarItem full propKey="linkColor" type="color" label="Links" />
        <ToolbarItem full propKey="noteColor" type="color" label="Note" />
      </ToolbarSection>
    </>
  );
};
