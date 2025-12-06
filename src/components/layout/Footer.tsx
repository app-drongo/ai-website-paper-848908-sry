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
    { platform: 'twitter', href: 'https://twitter.com/paper' },
    { platform: 'linkedin', href: 'https://linkedin.com/company/paper' },
    { platform: 'github', href: 'https://github.com/paper' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

const SocialIcon = ({ platform }: { platform: string }) => {
  const iconClass = 'h-5 w-5';
  switch (platform) {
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
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight">Paper</h2>
                <p className="text-background/60 text-sm">
                  <span data-editable="tagline">{config.tagline}</span>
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

              {/* Social Links */}
              <div className="flex items-center gap-4 pt-2">
                {config.socials.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    data-editable-href={`socials[${idx}].href`}
                    data-href={social.href}
                    className="text-background/60 hover:text-background transition-colors duration-200"
                    aria-label={`Follow us on ${social.platform}`}
                  >
                    <SocialIcon platform={social.platform} />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation Columns */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                {config.columns.map((column, colIdx) => (
                  <div key={colIdx} className="space-y-4">
                    <h3 className="text-xs font-medium uppercase tracking-widest text-background/40">
                      <span data-editable={`columns[${colIdx}].title`}>{column.title}</span>
                    </h3>
                    <ul className="space-y-3">
                      {column.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <a
                            href={link.href}
                            onClick={e => {
                              e.preventDefault();
                              navigate(link.href);
                            }}
                            data-editable-href={`columns[${colIdx}].links[${linkIdx}].href`}
                            data-href={link.href}
                            className="text-sm text-background/60 hover:text-background transition-colors duration-200"
                          >
                            <span data-editable={`columns[${colIdx}].links[${linkIdx}].label`}>
                              {link.label}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-background/10" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40">
            <span data-editable="copyright">{config.copyright}</span>
          </p>
          <div className="flex items-center gap-1">
            <span className="text-xs text-background/40">Infrastructure for the modern web</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
