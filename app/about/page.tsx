import type { Metadata } from 'next';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { founders } from '@/lib/site-content';

export const metadata: Metadata = { title: 'About | TRIVA AI', description: 'Meet the founders and discover the vision behind TRIVA AI.' };

export default function AboutPage() {
  return (
    <main className="site-shell"><div className="ambient-grid inner-grid" aria-hidden="true" /><SiteHeader />
      <section className="page-hero page-width"><span className="micro-label">About TRIVA AI</span><h1>Making intelligence feel <span>present.</span></h1><p>TRIVA AI stands for Tactical Robotic Intelligence &amp; Vision Assistant—a long-term effort to build a useful assistant that can understand and act in the physical world.</p></section>
      <section className="story-layout page-width"><div className="story-lead"><span className="section-index">OUR STORY</span><h2>Start small. Learn physically. Build toward the vision.</h2></div><div className="story-copy"><p>The project is inspired by the idea of an assistant that feels less like an app and more like a capable presence: able to observe, communicate, move, gesture, and help.</p><p>Phase 1 begins with an intentionally simple physical platform. It lets the founders work through the real challenges of embodiment while keeping the prototype easy to rebuild.</p><blockquote>“See. Think. Act.” keeps the work focused on the complete loop—from understanding the world to responding within it.</blockquote></div></section>
      <section className="section founders-section page-width"><div className="section-heading"><div><span className="micro-label">Founding team</span><h2>The people behind TRIVA AI.</h2></div></div><div className="founder-grid">{founders.map((founder) => <article key={founder.name}><div className="founder-avatar">{founder.initials}</div><span>{founder.role}</span><h3>{founder.name}</h3><p>Building the vision, experiments, and community around TRIVA AI.</p></article>)}</div></section>
      <section className="contact-cta page-width"><div><span className="micro-label">Follow the journey</span><h2>See what Phase 1 teaches us.</h2></div><div><a className="primary-button" href="/blog">Read the journal</a><a className="text-link" href="/contact">Get in touch</a></div></section><SiteFooter />
    </main>
  );
}
