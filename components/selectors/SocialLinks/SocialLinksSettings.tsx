'use client';

import React from 'react';
import { useNode } from '@craftjs/core';
import styled from 'styled-components';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { ToolbarSection, ToolbarItem } from '../../editor';
import { 
  UnitInput,
  AdvancedSection,
  AdvancedSettings 
} from '../../editor/PropertyControls';
import { ToolbarRadio } from '../../editor/Toolbar/ToolbarRadio';

const Row = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-end;
`;

const Column = styled.div`
  flex: 1;
`;

const Label = styled.label`
  display: block;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: #6b7280;
  margin-bottom: 6px;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 13px;
  background: #fafafa;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    background: white;
  }
`;

const LinksList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const LinkItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
`;

const LinkHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const GripIcon = styled.div`
  color: #9ca3af;
  cursor: grab;
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const DeleteButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #9ca3af;
  cursor: pointer;
  transition: all 0.2s;
  margin-left: auto;

  &:hover {
    background: #fee2e2;
    color: #ef4444;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 10px;
  border: 1px dashed #e0e0e0;
  border-radius: 6px;
  background: #fafafa;
  color: #666;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #3b82f6;
    color: #3b82f6;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
}

export function SocialLinksSettings() {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props,
  }));

  const links: SocialLink[] = props.links || [];

  const handleAdvancedChange = (value: AdvancedSettings) => {
    setProp((p: Record<string, unknown>) => { p.advanced = value; });
  };

  const addLink = () => {
    const newLink: SocialLink = {
      id: Date.now().toString(),
      platform: 'New Platform',
      url: '#',
      icon: '🔗',
    };
    setProp((p: Record<string, unknown>) => {
      p.links = [...links, newLink];
    });
  };

  const updateLink = (id: string, updates: Partial<SocialLink>) => {
    setProp((p: Record<string, unknown>) => {
      p.links = links.map((link: SocialLink) => 
        link.id === id ? { ...link, ...updates } : link
      );
    });
  };

  const removeLink = (id: string) => {
    setProp((p: Record<string, unknown>) => {
      p.links = links.filter((link: SocialLink) => link.id !== id);
    });
  };

  return (
    <div>
      <ToolbarSection title="Social Links" props={['links']}>
        <LinksList>
          {links.map((link: SocialLink) => (
            <LinkItem key={link.id}>
              <LinkHeader>
                <GripIcon>
                  <GripVertical />
                </GripIcon>
                <Input
                  type="text"
                  value={link.platform}
                  onChange={(e) => updateLink(link.id, { platform: e.target.value })}
                  placeholder="Platform name"
                  style={{ flex: 1 }}
                />
                <DeleteButton onClick={() => removeLink(link.id)} type="button">
                  <Trash2 />
                </DeleteButton>
              </LinkHeader>
              <Row>
                <Column>
                  <Label>Icon (emoji/HTML)</Label>
                  <Input
                    type="text"
                    value={link.icon}
                    onChange={(e) => updateLink(link.id, { icon: e.target.value })}
                    placeholder="📘 or <svg>..."
                  />
                </Column>
              </Row>
              <Label>URL</Label>
              <Input
                type="text"
                value={link.url}
                onChange={(e) => updateLink(link.id, { url: e.target.value })}
                placeholder="https://..."
              />
            </LinkItem>
          ))}
        </LinksList>
        <AddButton onClick={addLink} type="button" style={{ marginTop: 12 }}>
          <Plus /> Add Social Link
        </AddButton>
      </ToolbarSection>

      <ToolbarSection title="Icon Style" props={['iconSize', 'iconColor', 'iconBackground', 'iconBorderRadius']}>
        <Row>
          <Column>
            <Label>Icon Size</Label>
            <UnitInput
              value={props.iconSize || '44px'}
              onChange={(value) => setProp((p: Record<string, unknown>) => { p.iconSize = value; })}
              units={['px', 'em', 'rem']}
            />
          </Column>
          <Column>
            <Label>Border Radius</Label>
            <UnitInput
              value={props.iconBorderRadius || '50%'}
              onChange={(value) => setProp((p: Record<string, unknown>) => { p.iconBorderRadius = value; })}
              units={['px', '%']}
            />
          </Column>
        </Row>
        <div style={{ marginTop: 12 }}>
          <ToolbarItem full propKey="iconColor" type="color" label="Icon Color" />
        </div>
        <ToolbarItem full propKey="iconBackground" type="color" label="Background" />
      </ToolbarSection>

      <ToolbarSection title="Hover Effects" props={['hoverColor', 'hoverBackground', 'hoverScale']}>
        <ToolbarItem full propKey="hoverColor" type="color" label="Hover Color" />
        <ToolbarItem full propKey="hoverBackground" type="color" label="Hover Background" />
        <Row style={{ marginTop: 12 }}>
          <Column>
            <Label>Hover Scale</Label>
            <Input
              type="number"
              value={props.hoverScale || 1.1}
              onChange={(e) => setProp((p: Record<string, unknown>) => { p.hoverScale = parseFloat(e.target.value); })}
              step={0.05}
              min={0.9}
              max={1.3}
            />
          </Column>
          <Column>
            <Label>Transition (ms)</Label>
            <Input
              type="number"
              value={props.transitionDuration || 200}
              onChange={(e) => setProp((p: Record<string, unknown>) => { p.transitionDuration = parseInt(e.target.value); })}
              step={50}
            />
          </Column>
        </Row>
      </ToolbarSection>

      <ToolbarSection title="Layout" props={['gap', 'alignment']}>
        <Label>Gap</Label>
        <UnitInput
          value={props.gap || '12px'}
          onChange={(value) => setProp((p: Record<string, unknown>) => { p.gap = value; })}
          units={['px', 'em', 'rem']}
        />
        <div style={{ marginTop: 12 }}>
          <ToolbarItem propKey="alignment" type="radio" label="Alignment">
            <ToolbarRadio value="left" label="Left" />
            <ToolbarRadio value="center" label="Center" />
            <ToolbarRadio value="right" label="Right" />
          </ToolbarItem>
        </div>
      </ToolbarSection>

      <AdvancedSection
        value={props.advanced || { opacity: 100, zIndex: 0, customClasses: '', anchorId: '', customCSS: '' }}
        onChange={handleAdvancedChange}
      />
    </div>
  );
}
