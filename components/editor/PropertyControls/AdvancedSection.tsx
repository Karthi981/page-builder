import React, { useState } from 'react';
import styled from 'styled-components';
import {
  ChevronDown,
  ChevronUp,
  Code,
  Layers,
  Hash,
  Anchor,
} from 'lucide-react';
import { OpacityControl } from './OpacityControl';

const Container = styled.div`
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  margin-top: 12px;
`;

const Header = styled.button<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 12px 14px;
  background: ${({ $isOpen }) => ($isOpen ? '#f9fafb' : '#ffffff')};
  border: none;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #f9fafb;
  }
`;

const HeaderTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: #f3f4f6;
  border-radius: 6px;
  color: #6b7280;

  svg {
    width: 14px;
    height: 14px;
  }
`;

const ChevronWrapper = styled.div`
  color: #9ca3af;
  display: flex;
  align-items: center;

  svg {
    width: 18px;
    height: 18px;
  }
`;

const Content = styled.div<{ $isOpen: boolean }>`
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  padding: 16px;
  background: #fafafa;
  border-top: 1px solid #e5e7eb;
`;

const FieldGroup = styled.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const FieldLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: #6b7280;
  margin-bottom: 8px;

  svg {
    width: 12px;
    height: 12px;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 13px;
  background: white;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const NumberInputSmall = styled.input`
  width: 80px;
  padding: 8px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 13px;
  background: white;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 12px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  background: #1e1e1e;
  color: #d4d4d4;
  resize: vertical;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }

  &::placeholder {
    color: #6b7280;
  }
`;

const Row = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-start;
`;

const Column = styled.div`
  flex: 1;
`;

export interface AdvancedSettings {
  customCSS?: string;
  zIndex?: number;
  opacity?: number;
  customClasses?: string;
  anchorId?: string;
}

interface AdvancedSectionProps {
  value: AdvancedSettings;
  onChange: (value: AdvancedSettings) => void;
  showCustomCSS?: boolean;
  showZIndex?: boolean;
  showOpacity?: boolean;
  showClasses?: boolean;
  showAnchorId?: boolean;
  defaultOpen?: boolean;
}

export const AdvancedSection: React.FC<AdvancedSectionProps> = ({
  value,
  onChange,
  showCustomCSS = true,
  showZIndex = true,
  showOpacity = true,
  showClasses = true,
  showAnchorId = true,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const handleChange = <K extends keyof AdvancedSettings>(
    key: K,
    newValue: AdvancedSettings[K],
  ) => {
    onChange({
      ...value,
      [key]: newValue,
    });
  };

  return (
    <Container>
      <Header $isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} type="button">
        <HeaderTitle>
          <IconWrapper>
            <Layers />
          </IconWrapper>
          Advanced
        </HeaderTitle>
        <ChevronWrapper>
          {isOpen ? <ChevronUp /> : <ChevronDown />}
        </ChevronWrapper>
      </Header>

      <Content $isOpen={isOpen}>
        {showOpacity && (
          <FieldGroup>
            <OpacityControl
              value={value.opacity ?? 100}
              onChange={(newOpacity) => handleChange('opacity', newOpacity)}
              showPreview={false}
            />
          </FieldGroup>
        )}

        <Row>
          {showZIndex && (
            <Column>
              <FieldGroup>
                <FieldLabel>
                  <Layers /> Z-Index
                </FieldLabel>
                <NumberInputSmall
                  type="number"
                  value={value.zIndex ?? 0}
                  onChange={(e) =>
                    handleChange('zIndex', parseInt(e.target.value) || 0)
                  }
                  placeholder="0"
                />
              </FieldGroup>
            </Column>
          )}

          {showAnchorId && (
            <Column>
              <FieldGroup>
                <FieldLabel>
                  <Anchor /> Anchor ID
                </FieldLabel>
                <Input
                  type="text"
                  value={value.anchorId ?? ''}
                  onChange={(e) => handleChange('anchorId', e.target.value)}
                  placeholder="section-id"
                />
              </FieldGroup>
            </Column>
          )}
        </Row>

        {showClasses && (
          <FieldGroup>
            <FieldLabel>
              <Hash /> CSS Classes
            </FieldLabel>
            <Input
              type="text"
              value={value.customClasses ?? ''}
              onChange={(e) => handleChange('customClasses', e.target.value)}
              placeholder="class-one class-two"
            />
          </FieldGroup>
        )}

        {showCustomCSS && (
          <FieldGroup>
            <FieldLabel>
              <Code /> Custom CSS
            </FieldLabel>
            <TextArea
              value={value.customCSS ?? ''}
              onChange={(e) => handleChange('customCSS', e.target.value)}
              placeholder={`/* Custom styles */
.element {
  /* Your CSS here */
}`}
            />
          </FieldGroup>
        )}
      </Content>
    </Container>
  );
};

export default AdvancedSection;
