// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import React from 'react';
import fs from 'fs';
import path from 'path';
import { render, screen, cleanup } from '@testing-library/react';
import PrivacyTermsDetails from '../PrivacyTermsDetails.js';
import { translate } from '../../../utils/translate.js';

afterEach(cleanup);

// The About page is the official wording; the panel must say the same thing.
// Reads the "Privacy and AI terms of use" section of about-<lang>.md and
// returns its headings and paragraphs as plain text (links reduced to their
// label), with the link targets alongside.
const aboutSection = (lang) => {
  const md = fs.readFileSync(path.resolve(__dirname, `../../../../public/content/about-${lang}.md`), 'utf8')
    .replace(/\r\n/g, '\n');
  const lines = md.split('\n');
  const start = lines.findIndex(l => l.startsWith('## ') && l.includes(translate('homepage.privacy.title', lang)));
  const end = lines.findIndex((l, i) => i > start && l.startsWith('## '));
  const body = lines.slice(start + 1, end).join('\n');
  const links = [...body.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(([, label, href]) => ({ label, href }));
  const blocks = body.trim().split(/\n+/).map(s => s.trim()).filter(Boolean);
  return {
    headings: blocks.filter(b => b.startsWith('### ')).map(b => b.slice(4)),
    paragraphs: blocks.filter(b => !b.startsWith('#')).map(b => b.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')),
    links,
  };
};

describe.each(['en', 'fr'])('PrivacyTermsDetails (%s)', (lang) => {
  const t = (key) => translate(key, lang);

  it('matches the About page headings, paragraphs and links', () => {
    const { container } = render(<PrivacyTermsDetails t={t} lang={lang} />);
    const about = aboutSection(lang);

    expect([...container.querySelectorAll('h3')].map(h => h.textContent)).toEqual(about.headings);
    expect([...container.querySelectorAll('p')].map(p => p.textContent)).toEqual(about.paragraphs);
    expect([...container.querySelectorAll('a')].map(a => ({ label: a.textContent, href: a.getAttribute('href') })))
      .toEqual(about.links);
  });

  it('uses plain links whose accessible name is their visible text', () => {
    const { container } = render(<PrivacyTermsDetails t={t} lang={lang} />);
    for (const a of container.querySelectorAll('a')) {
      expect(a.hasAttribute('aria-label')).toBe(false);
    }
  });

  it('leaves no unfilled {placeholder} in the text', () => {
    const { container } = render(<PrivacyTermsDetails t={t} lang={lang} />);
    expect(container.textContent).not.toMatch(/\{\w+\}/);
  });

  it('gives each section a level 3 heading', () => {
    render(<PrivacyTermsDetails t={t} lang={lang} />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
  });
});
