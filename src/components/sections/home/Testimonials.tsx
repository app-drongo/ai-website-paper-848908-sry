'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useState, useRef } from 'react';

const DEFAULT_TESTIMONIALS = {
  sectionLabel: 'Testimonials',
  heading: 'What teams are saying',
  testimonials: [
    {
      quote:
        'Paper has completely silenced the chaos of our Monday mornings. The approval workflows alone saved us 10 hours a week.',
      name: 'Sarah Chen',
      title: 'Head of Growth',
      company: 'Vercel',
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      avatarAlt: 'Sarah Chen portrait',
    },
    {
      quote:
        'Finally, a scheduling tool that feels like infrastructure, not a toy. The multi-channel composer is genuinely brilliant.',
      name: 'Marcus Webb',
      title: 'Content Director',
      company: 'Linear',
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      avatarAlt: 'Marcus Webb portrait',
    },
    {
      quote:
        'We migrated from three different tools to Paper. The unified analytics dashboard changed how we measure success.',
      name: 'Elena Rodriguez',
      title: 'Social Media Manager',
      company: 'Notion',
      avatarUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      avatarAlt: 'Elena Rodriguez portrait',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const [isHovered, setIsHovered] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <span
            className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
            data-editable="sectionLabel"
          >
            {config.sectionLabel}
          </span>
          <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
            <span data-editable="heading">{config.heading}</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation Arrows */}
          <div
            className={`absolute -left-4 top-1/2 z-10 -translate-y-1/2 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              className="h-10 w-10 rounded-full border-border bg-card shadow-sm hover:bg-accent"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </div>
          <div
            className={`absolute -right-4 top-1/2 z-10 -translate-y-1/2 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              className="h-10 w-10 rounded-full border-border bg-card shadow-sm hover:bg-accent"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Scrollable Cards */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {config.testimonials.map((testimonial, idx) => (
              <Card
                key={idx}
                className="min-w-[340px] max-w-[400px] flex-shrink-0 border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-md sm:min-w-[380px]"
                style={{ backgroundColor: '#FFFCF9' }}
              >
                <CardContent className="p-8">
                  {/* Quote */}
                  <blockquote className="mb-8">
                    <p
                      className="font-serif text-lg italic leading-relaxed text-card-foreground"
                      data-editable={`testimonials[${idx}].quote`}
                    >
                      "{testimonial.quote}"
                    </p>
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full grayscale">
                      <Image
                        src={testimonial.avatarUrl}
                        alt={testimonial.avatarAlt}
                        fill
                        className="object-cover"
                        data-editable-src={`testimonials[${idx}].avatarUrl`}
                      />
                    </div>
                    <div>
                      <p
                        className="font-medium text-card-foreground"
                        data-editable={`testimonials[${idx}].name`}
                      >
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        <span data-editable={`testimonials[${idx}].title`}>
                          {testimonial.title}
                        </span>
                        {', '}
                        <span data-editable={`testimonials[${idx}].company`}>
                          {testimonial.company}
                        </span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
