'use client';

import { useNode, useEditor } from '@craftjs/core';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import ContentEditable from 'react-contenteditable';
import { styled } from 'styled-components';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { CarouselSettings } from './CarouselSettings';

export interface CarouselSlide {
  id: string;
  imageUrl: string;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

export interface CarouselProps {
  // Type
  type?: 'image' | 'card';

  // Slides
  slides?: CarouselSlide[];

  // Autoplay
  autoplay?: boolean;
  autoplaySpeed?: number;
  pauseOnHover?: boolean;

  // Navigation
  showArrows?: boolean;
  showDots?: boolean;
  infiniteLoop?: boolean;

  // Sizing
  slideHeight?: number;
  gap?: number;
  slidesToShow?: number;

  // Card Styling (for card type)
  cardBackground?: { r: number; g: number; b: number; a: number };
  cardBorderRadius?: number;
  cardShadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  cardPadding?: number;

  // Arrow Styling
  arrowBackground?: { r: number; g: number; b: number; a: number };
  arrowColor?: { r: number; g: number; b: number; a: number };
  arrowSize?: number;

  // Dot Styling
  dotColor?: { r: number; g: number; b: number; a: number };
  dotActiveColor?: { r: number; g: number; b: number; a: number };
  dotSize?: number;

  // Transitions
  transitionDuration?: number;
  transitionEasing?: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';
}

const getShadow = (shadow: string) => {
  switch (shadow) {
    case 'sm':
      return '0 1px 2px 0 rgb(0 0 0 / 0.05)';
    case 'md':
      return '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)';
    case 'lg':
      return '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)';
    case 'xl':
      return '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)';
    default:
      return 'none';
  }
};

const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`;

const SlidesContainer = styled.div<{
  $gap: number;
  $transitionDuration: number;
  $transitionEasing: string;
  $translateX: number;
}>`
  display: flex;
  gap: ${({ $gap }) => $gap}px;
  transition: ${({ $transitionDuration, $transitionEasing }) =>
    `transform ${$transitionDuration}ms ${$transitionEasing}`};
  transform: ${({ $translateX }) => `translateX(-${$translateX}%)`};
`;

const ImageSlide = styled.div<{
  $imageUrl: string;
  $height: number;
  $slidesToShow: number;
  $gap: number;
}>`
  flex: 0 0
    calc(
      ${({ $slidesToShow }) => 100 / $slidesToShow}% -
        ${({ $gap, $slidesToShow }) =>
          ($gap * ($slidesToShow - 1)) / $slidesToShow}px
    );
  height: ${({ $height }) => $height}px;
  background-image: ${({ $imageUrl }) => `url(${$imageUrl})`};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 8px;
`;

const CardSlide = styled.div<{
  $background: string;
  $borderRadius: number;
  $shadow: string;
  $padding: number;
  $slidesToShow: number;
  $gap: number;
}>`
  flex: 0 0
    calc(
      ${({ $slidesToShow }) => 100 / $slidesToShow}% -
        ${({ $gap, $slidesToShow }) =>
          ($gap * ($slidesToShow - 1)) / $slidesToShow}px
    );
  display: flex;
  flex-direction: column;
  background-color: ${({ $background }) => $background};
  border-radius: ${({ $borderRadius }) => $borderRadius}px;
  box-shadow: ${({ $shadow }) => $shadow};
  padding: ${({ $padding }) => $padding}px;
  overflow: hidden;
`;

const CardImage = styled.div<{
  $imageUrl: string;
  $height: number;
  $borderRadius: number;
  $padding: number;
}>`
  width: calc(100% + ${({ $padding }) => $padding * 2}px);
  height: ${({ $height }) => $height}px;
  background-image: ${({ $imageUrl }) => `url(${$imageUrl})`};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  margin: -${({ $padding }) => $padding}px;
  margin-bottom: ${({ $padding }) => $padding}px;
  border-radius: ${({ $borderRadius }) =>
    `${$borderRadius}px ${$borderRadius}px 0 0`};
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

const CardTitle = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  line-height: 1.3;
`;

const CardDescription = styled.div`
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
  flex: 1;
`;

const CardButton = styled.button`
  align-self: flex-start;
  padding: 8px 16px;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  margin-top: 8px;

  &:hover {
    background-color: #2563eb;
  }
`;

const ArrowButton = styled.button<{
  $position: 'left' | 'right';
  $background: string;
  $color: string;
  $size: number;
}>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ $position }) => ($position === 'left' ? 'left: 16px' : 'right: 16px')};
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  background-color: ${({ $background }) => $background};
  color: ${({ $color }) => $color};
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  &:hover {
    transform: translateY(-50%) scale(1.1);
  }

  svg {
    width: ${({ $size }) => $size * 0.5}px;
    height: ${({ $size }) => $size * 0.5}px;
  }
`;

const DotsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
`;

const Dot = styled.button<{
  $active: boolean;
  $color: string;
  $activeColor: string;
  $size: number;
}>`
  width: ${({ $size, $active }) => ($active ? $size * 2 : $size)}px;
  height: ${({ $size }) => $size}px;
  border-radius: ${({ $size }) => $size / 2}px;
  background-color: ${({ $active, $color, $activeColor }) =>
    $active ? $activeColor : $color};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    opacity: 0.8;
  }
`;

const defaultSlides: CarouselSlide[] = [
  {
    id: '1',
    imageUrl:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop',
    title: 'First Slide',
    description: 'Description for the first slide',
    buttonText: 'Learn More',
  },
  {
    id: '2',
    imageUrl:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
    title: 'Second Slide',
    description: 'Description for the second slide',
    buttonText: 'Get Started',
  },
  {
    id: '3',
    imageUrl:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
    title: 'Third Slide',
    description: 'Description for the third slide',
    buttonText: 'Explore',
  },
];

export const Carousel = (props: CarouselProps) => {
  const {
    type = 'image',
    slides = defaultSlides,
    autoplay = true,
    autoplaySpeed = 3000,
    pauseOnHover = true,
    showArrows = true,
    showDots = true,
    infiniteLoop = true,
    slideHeight = 300,
    gap = 16,
    slidesToShow = 1,
    cardBackground = { r: 255, g: 255, b: 255, a: 1 },
    cardBorderRadius = 12,
    cardShadow = 'md',
    cardPadding = 16,
    arrowBackground = { r: 255, g: 255, b: 255, a: 0.9 },
    arrowColor = { r: 31, g: 41, b: 55, a: 1 },
    arrowSize = 40,
    dotColor = { r: 209, g: 213, b: 219, a: 1 },
    dotActiveColor = { r: 59, g: 130, b: 246, a: 1 },
    dotSize = 8,
    transitionDuration = 300,
    transitionEasing = 'ease-out',
  } = props;

  const {
    connectors: { connect },
    setProp,
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const toRgba = (color: { r: number; g: number; b: number; a: number }) =>
    `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;

  const totalSlides = slides.length;
  const maxIndex = Math.max(0, totalSlides - slidesToShow);

  const goToSlide = useCallback(
    (index: number) => {
      if (infiniteLoop) {
        if (index < 0) {
          setCurrentIndex(maxIndex);
        } else if (index > maxIndex) {
          setCurrentIndex(0);
        } else {
          setCurrentIndex(index);
        }
      } else {
        setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
      }
    },
    [infiniteLoop, maxIndex],
  );

  const goToPrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  // Autoplay
  useEffect(() => {
    if (autoplay && !isPaused && !enabled) {
      intervalRef.current = setInterval(() => {
        goToNext();
      }, autoplaySpeed);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoplay, autoplaySpeed, isPaused, goToNext, enabled]);

  const handleMouseEnter = () => {
    if (pauseOnHover) {
      setIsPaused(true);
    }
  };

  const handleMouseLeave = () => {
    if (pauseOnHover) {
      setIsPaused(false);
    }
  };

  const translateX = (currentIndex * 100) / slidesToShow;

  return (
    <CarouselWrapper
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <SlidesContainer
        $gap={gap}
        $transitionDuration={transitionDuration}
        $transitionEasing={transitionEasing}
        $translateX={translateX}
      >
        {slides.map((slide, index) =>
          type === 'image' ? (
            <ImageSlide
              key={slide.id}
              $imageUrl={slide.imageUrl}
              $height={slideHeight}
              $slidesToShow={slidesToShow}
              $gap={gap}
            />
          ) : (
            <CardSlide
              key={slide.id}
              $background={toRgba(cardBackground)}
              $borderRadius={cardBorderRadius}
              $shadow={getShadow(cardShadow)}
              $padding={cardPadding}
              $slidesToShow={slidesToShow}
              $gap={gap}
            >
              <CardImage
                $imageUrl={slide.imageUrl}
                $height={slideHeight * 0.5}
                $borderRadius={cardBorderRadius}
                $padding={cardPadding}
              />
              <CardContent>
                {enabled ? (
                  <ContentEditable
                    html={slide.title || ''}
                    disabled={!enabled}
                    onChange={(e) => {
                      setProp((prop: CarouselProps) => {
                        if (prop.slides && prop.slides[index]) {
                          prop.slides[index].title = e.target.value;
                        }
                      }, 500);
                    }}
                    tagName="div"
                    style={{
                      fontSize: '18px',
                      fontWeight: 600,
                      color: '#1f2937',
                      lineHeight: 1.3,
                      outline: 'none',
                    }}
                  />
                ) : (
                  <CardTitle>{slide.title}</CardTitle>
                )}

                {enabled ? (
                  <ContentEditable
                    html={slide.description || ''}
                    disabled={!enabled}
                    onChange={(e) => {
                      setProp((prop: CarouselProps) => {
                        if (prop.slides && prop.slides[index]) {
                          prop.slides[index].description = e.target.value;
                        }
                      }, 500);
                    }}
                    tagName="div"
                    style={{
                      fontSize: '14px',
                      color: '#6b7280',
                      lineHeight: 1.5,
                      flex: 1,
                      outline: 'none',
                    }}
                  />
                ) : (
                  <CardDescription>{slide.description}</CardDescription>
                )}

                {slide.buttonText && (
                  <CardButton>
                    {enabled ? (
                      <ContentEditable
                        html={slide.buttonText}
                        disabled={!enabled}
                        onChange={(e) => {
                          setProp((prop: CarouselProps) => {
                            if (prop.slides && prop.slides[index]) {
                              prop.slides[index].buttonText = e.target.value;
                            }
                          }, 500);
                        }}
                        tagName="span"
                        style={{ outline: 'none' }}
                      />
                    ) : (
                      slide.buttonText
                    )}
                  </CardButton>
                )}
              </CardContent>
            </CardSlide>
          ),
        )}
      </SlidesContainer>

      {showArrows && totalSlides > slidesToShow && (
        <>
          <ArrowButton
            $position="left"
            $background={toRgba(arrowBackground)}
            $color={toRgba(arrowColor)}
            $size={arrowSize}
            onClick={goToPrev}
          >
            <ChevronLeft />
          </ArrowButton>
          <ArrowButton
            $position="right"
            $background={toRgba(arrowBackground)}
            $color={toRgba(arrowColor)}
            $size={arrowSize}
            onClick={goToNext}
          >
            <ChevronRight />
          </ArrowButton>
        </>
      )}

      {showDots && totalSlides > slidesToShow && (
        <DotsContainer>
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <Dot
              key={index}
              $active={index === currentIndex}
              $color={toRgba(dotColor)}
              $activeColor={toRgba(dotActiveColor)}
              $size={dotSize}
              onClick={() => goToSlide(index)}
            />
          ))}
        </DotsContainer>
      )}
    </CarouselWrapper>
  );
};

Carousel.craft = {
  displayName: 'Carousel',
  props: {
    type: 'image',
    slides: defaultSlides,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    showArrows: true,
    showDots: true,
    infiniteLoop: true,
    slideHeight: 300,
    gap: 16,
    slidesToShow: 1,
    cardBackground: { r: 255, g: 255, b: 255, a: 1 },
    cardBorderRadius: 12,
    cardShadow: 'md',
    cardPadding: 16,
    arrowBackground: { r: 255, g: 255, b: 255, a: 0.9 },
    arrowColor: { r: 31, g: 41, b: 55, a: 1 },
    arrowSize: 40,
    dotColor: { r: 209, g: 213, b: 219, a: 1 },
    dotActiveColor: { r: 59, g: 130, b: 246, a: 1 },
    dotSize: 8,
    transitionDuration: 300,
    transitionEasing: 'ease-out',
  },
  related: {
    toolbar: CarouselSettings,
  },
};
