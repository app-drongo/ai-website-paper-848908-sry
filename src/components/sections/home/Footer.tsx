'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Twitter, Linkedin, Github } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  tagline: 'Designed in San Francisco',
  copyright: '© 2024 Paper. All rights reserved.',
  ctaText: 'Start for free',
  ctaHref: '/signup',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Integrations', href: '/integrations' },
        { label: 'Changelog', href: '/changelog' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '/docs' },
        { label: 'Help Center', href: '/help' },
        { label: 'API Reference', href: '/api' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
        { label: 'Security', href: '/security' },
      ],
    },
  ],
  socials: [
    { label: 'Twitter', href: 'https://twitter.com/paper', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/paper', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/paper', icon: 'github' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

const SocialIcon = ({ icon }: { icon: string }) => {
  const iconClass = 'h-5 w-5';
  switch (icon) {
    case 'twitter':
      return <Twitter className={iconClass} />;
    case 'linkedin':
      return <Linkedin className={iconClass} />;
    case 'github':
      return <Github className={iconClass} />;
    default:
      return null;
  }
};

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  return (
    <footer id="footer" className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left Section - Brand & CTA */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight">Paper</h2>
              <p className="text-background/60 text-sm" data-editable="tagline">
                {config.tagline}
              </p>
            </div>
            <Button
              onClick={() => navigate(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-background text-foreground hover:bg-background/90 rounded-md px-6"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {config.columns.map((column, colIdx) => (
              <div key={colIdx} className="space-y-4">
                <h3
                  className="text-xs font-medium uppercase tracking-widest text-background/40"
                  data-editable={`columns[${colIdx}].title`}
                >
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <button
                        onClick={() => navigate(link.href)}
                        data-editable-href={`columns[${colIdx}].links[${linkIdx}].href`}
                        data-href={link.href}
                        className="text-sm text-background/60 hover:text-background transition-colors duration-200"
                      >
                        <span data-editable={`columns[${colIdx}].links[${linkIdx}].label`}>
                          {link.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-12 bg-background/10" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-background/40" data-editable="copyright">
            {config.copyright}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {config.socials.map((social, idx) => (
              <button
                key={idx}
                onClick={() => navigate(social.href)}
                data-editable-href={`socials[${idx}].href`}
                data-href={social.href}
                aria-label={social.label}
                className="p-2 text-background/40 hover:text-background transition-colors duration-200"
              >
                <SocialIcon icon={social.icon} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Grid Texture Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
    </footer>
  );
}
