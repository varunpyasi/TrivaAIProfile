import { Mail, MapPin, Phone } from 'lucide-react';
import type { Metadata } from 'next';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { contact } from '@/lib/site-content';

export const metadata: Metadata = { title: 'Contact | TRIVA AI', description: 'Contact the TRIVA AI founding team.' };

export default function ContactPage() {
  return (
    <main className="site-shell"><div className="ambient-grid inner-grid" aria-hidden="true" /><SiteHeader />
      <section className="page-hero compact-hero page-width"><span className="micro-label">Contact</span><h1>Start a <span>conversation.</span></h1><p>Questions, ideas, collaboration, or interest in the build—reach the founding team directly.</p></section>
      <section className="contact-layout page-width"><div className="contact-intro"><span className="section-index">DIRECT CONTACT</span><h2>{contact.name}</h2><p>Founder, TRIVA AI</p><div className="contact-links"><div><span><Mail aria-hidden="true" /></span><div><small>Email</small><strong>{contact.emailDisplay}</strong></div></div><div><span><Phone aria-hidden="true" /></span><div><small>Mobile</small><strong>{contact.phoneDisplay}</strong></div></div><div><span><MapPin aria-hidden="true" /></span><div><small>Website</small><strong>triva-ai.in</strong></div></div></div></div><div className="contact-panel"><span className="micro-label">What to include</span><h2>Help us understand your message.</h2><ul><li><strong>Collaboration</strong><span>Tell us about your background and the part of TRIVA AI that interests you.</span></li><li><strong>Technical ideas</strong><span>Share the problem, constraints, and what you have already tried.</span></li><li><strong>General questions</strong><span>Point us to the relevant prototype phase or journal entry.</span></li></ul><span className="primary-button disabled-button">Contact details masked for now</span></div></section>
      <SiteFooter />
    </main>
  );
}
