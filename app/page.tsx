import { ArrowRight, Bot, BrainCircuit, Cpu, Eye, MoveRight, Radio, Sparkles } from 'lucide-react';

import { BlogCard } from '@/components/blog-card';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { blogPosts, brandAlt, founders } from '@/lib/site-content';

export default function Home() {
  return (
    <main className="site-shell">
      <div className="ambient-grid" aria-hidden="true" /><div className="ambient-glow ambient-glow-one" aria-hidden="true" /><div className="ambient-glow ambient-glow-two" aria-hidden="true" />
      <SiteHeader />
      <section className="hero page-width" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span>Embodied intelligence</span><span className="eyebrow-rule" /><span>Phase 1</span></div>
          <h1>Intelligence that can <span>step into the real world.</span></h1>
          <p className="hero-description">TRIVA AI is building a JARVIS-inspired robotic assistant designed to see, think, communicate, and act in the physical world.</p>
          <div className="hero-actions"><a className="primary-button" href="/prototype">Explore the prototype <ArrowRight aria-hidden="true" /></a><a className="text-link" href="/blog">Follow the build <MoveRight aria-hidden="true" /></a></div>
          <div className="hero-facts"><span><strong>01</strong>Prototype active</span><span><strong>6WD</strong>Mobile platform</span><span><strong>C6</strong>Drive control</span></div>
        </div>
        <div className="vision-core" aria-label="TRIVA AI Phase 1 prototype status">
          <div className="core-orbit orbit-outer" /><div className="core-orbit orbit-middle" /><div className="core-orbit orbit-inner" /><div className="core-scan" />
          <div className="core-center"><img className="core-logo core-logo-light" src="/triva-ai-logo-square-light.png" alt={brandAlt} /><img className="core-logo core-logo-dark" src="/triva-ai-logo-square-dark.png" alt={brandAlt} /></div>
          <span className="orbit-node node-one" aria-hidden="true" /><span className="orbit-node node-two" aria-hidden="true" />
          <div className="core-readout readout-top"><span>PHASE 1</span><p>Rapid prototype</p></div><div className="core-readout readout-bottom"><span>ACTIVE</span><p>Build journal open</p></div>
        </div>
      </section>

      <section className="statement-band"><div className="page-width"><span className="section-index">01 / The mission</span><p>One assistant. Three capabilities. A single goal: make intelligent help present in the world around you.</p></div></section>

      <section className="section page-width">
        <div className="section-heading"><div><span className="micro-label">The operating principle</span><h2>See. Think. Act.</h2></div><p>Every experiment connects perception, reasoning, and physical response into one embodied system.</p></div>
        <div className="capability-grid">
          <article className="capability-card"><span>01</span><Eye aria-hidden="true" /><h3>See.</h3><p>Perceive people, objects, and the spaces it moves through.</p></article>
          <article className="capability-card"><span>02</span><BrainCircuit aria-hidden="true" /><h3>Think.</h3><p>Understand context, communicate naturally, and make decisions.</p></article>
          <article className="capability-card"><span>03</span><Bot aria-hidden="true" /><h3>Act.</h3><p>Move, gesture, and respond through an embodied robotic system.</p></article>
        </div>
      </section>

      <section className="section prototype-preview-wrap">
        <div className="page-width prototype-preview">
          <div className="prototype-copy"><span className="micro-label">Phase 1 prototype</span><h2>A fast-learning body for a long-term vision.</h2><p>The current prototype combines a cardboard upper body—head, chest, arms, hands, eyes, and speaker—with a 6WD RC chassis. It is a deliberate rapid-prototyping platform, not the final enclosure.</p><a className="secondary-button" href="/prototype">See the system <ArrowRight aria-hidden="true" /></a></div>
          <div className="system-list"><article><Cpu aria-hidden="true" /><div><span>Drive control</span><strong>ESP32-C6</strong><p>Controls the six drive motors.</p></div></article><article><Radio aria-hidden="true" /><div><span>Upper body</span><strong>Servo articulation</strong><p>Head, arms, hands, and other moving parts.</p></div></article><article><Sparkles aria-hidden="true" /><div><span>Construction</span><strong>Rapid prototype</strong><p>Easy to adjust as the design evolves.</p></div></article></div>
        </div>
      </section>

      <section className="section page-width">
        <div className="section-heading"><div><span className="micro-label">From the build journal</span><h2>Building in public.</h2></div><a className="text-link" href="/blog">View all articles <MoveRight aria-hidden="true" /></a></div>
        <div className="blog-grid home-blog-grid">{blogPosts.map((post, index) => <BlogCard key={post.slug} post={post} featured={index === 0} />)}</div>
      </section>

      <section className="section founders-strip"><div className="page-width founders-strip-inner"><div><span className="micro-label">The founders</span><h2>Built by people who want intelligence to feel present.</h2></div><div className="founder-mini-grid">{founders.map((founder) => <article key={founder.name}><span>{founder.initials}</span><div><strong>{founder.name}</strong><p>{founder.role}</p></div></article>)}</div><a className="secondary-button" href="/about">Our story <ArrowRight aria-hidden="true" /></a></div></section>
      <section className="contact-cta page-width"><div><span className="micro-label">Let’s build what comes next</span><h2>Follow Phase 1 or start a conversation.</h2></div><div><a className="primary-button" href="/contact">Contact TRIVA AI <ArrowRight aria-hidden="true" /></a><a className="text-link" href="/blog">Read the journal <MoveRight aria-hidden="true" /></a></div></section>
      <SiteFooter />
    </main>
  );
}
