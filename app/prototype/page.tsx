import { Box, Cpu, Move3D, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = { title: 'Phase 1 Prototype | TRIVA AI', description: 'Explore the current TRIVA AI Phase 1 rapid prototype and its confirmed system choices.' };

export default function PrototypePage() {
  return (
    <main className="site-shell"><div className="ambient-grid inner-grid" aria-hidden="true" /><SiteHeader />
      <section className="page-hero page-width"><span className="micro-label">Phase 1 / Prototype</span><h1>A body built to <span>learn quickly.</span></h1><p>The current half-humanoid prototype turns the TRIVA AI vision into something physical, testable, and easy to improve.</p></section>
      <section className="prototype-blueprint page-width"><div className="blueprint-copy"><span className="section-index">CURRENT FORM</span><h2>Cardboard upper body. Mobile base. Real experiments.</h2><p>A head, chest, articulated arms and hands, eyes, and a speaker are mounted on a 6WD RC chassis. Cardboard keeps the structure adaptable while the team validates movement and interaction.</p></div><div className="blueprint-stack"><div className="blueprint-part"><span>01</span><strong>Head + eyes</strong><p>Physical space for perception and expressive movement.</p></div><div className="blueprint-part"><span>02</span><strong>Chest + speaker</strong><p>The core upper-body structure and voice output position.</p></div><div className="blueprint-part"><span>03</span><strong>Arms + hands</strong><p>Servo-articulated parts for gestures and interaction.</p></div><div className="blueprint-part"><span>04</span><strong>6WD base</strong><p>A mobile platform controlled through an ESP32-C6.</p></div></div></section>
      <section className="section page-width"><div className="section-heading"><div><span className="micro-label">Confirmed foundations</span><h2>What Phase 1 uses today.</h2></div><p>We document confirmed choices clearly and leave future hardware open until it is selected.</p></div><div className="detail-grid"><article><Cpu aria-hidden="true" /><h3>ESP32-C6</h3><p>Controls the six drive motors on the mobile platform.</p></article><article><Move3D aria-hidden="true" /><h3>Servo articulation</h3><p>Moves the head, arms, hands, and other upper-body parts.</p></article><article><Box aria-hidden="true" /><h3>Cardboard structure</h3><p>The current rapid-prototyping material, not the final enclosure.</p></article><article><ShieldCheck aria-hidden="true" /><h3>Open decisions</h3><p>Cameras, sensors, drivers, power, microphones, and the main AI computer remain under evaluation.</p></article></div></section>
      <section className="contact-cta page-width"><div><span className="micro-label">See the decisions as they happen</span><h2>The build journal explains every step.</h2></div><a className="primary-button" href="/blog">Read build notes</a></section><SiteFooter />
    </main>
  );
}
