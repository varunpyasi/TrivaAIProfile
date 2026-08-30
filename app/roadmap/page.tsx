import type { Metadata } from 'next';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = { title: 'Roadmap | TRIVA AI', description: 'Follow the TRIVA AI roadmap from Phase 1 rapid prototype toward embodied assistance.' };

const phases = [
  { number: '01', status: 'Active now', title: 'Embodied prototype', text: 'Bring the 6WD base, ESP32-C6 drive control, servo articulation, physical form, and communication surfaces into one testable platform.', items: ['Mobile control foundation', 'Upper-body movement experiments', 'Rapid structural iteration', 'Build journal and demonstrations'] },
  { number: '02', status: 'Next', title: 'Integrated perception', text: 'Connect selected sensing and perception systems to the body after the Phase 1 platform is dependable.', items: ['Hardware selected from evidence', 'Perception pipeline integration', 'Context-aware interaction tests'] },
  { number: '03', status: 'Long-term direction', title: 'Coordinated assistance', text: 'Unify perception, reasoning, communication, and safe physical action into an increasingly capable assistant.', items: ['Natural multimodal interaction', 'Coordinated movement and response', 'Useful assistance in real environments'] },
];

export default function RoadmapPage() {
  return (
    <main className="site-shell"><div className="ambient-grid inner-grid" aria-hidden="true" /><SiteHeader />
      <section className="page-hero page-width"><span className="micro-label">Product roadmap</span><h1>From a prototype to an <span>embodied assistant.</span></h1><p>A direction for the journey—not a promise of untested hardware or dates.</p></section>
      <section className="roadmap-list page-width">{phases.map((phase, index) => <article className={index === 0 ? 'roadmap-item is-current' : 'roadmap-item'} key={phase.number}><div className="roadmap-marker"><span>{phase.number}</span><i /></div><div className="roadmap-content"><span className="phase-status">{phase.status}</span><h2>{phase.title}</h2><p>{phase.text}</p><ul>{phase.items.map((item) => <li key={item}>{item}</li>)}</ul></div></article>)}</section>
      <section className="roadmap-note page-width"><span>Our principle</span><p>Publish what is learned. Confirm hardware only when it is selected. Let evidence—not hype—shape the next phase.</p></section><SiteFooter />
    </main>
  );
}
