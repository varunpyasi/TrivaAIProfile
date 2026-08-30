'use client';

import { ArrowDown, Moon, Sun } from 'lucide-react';

import { Button } from '@/components/ui/button';

const brandAlt =
  'TRIVA AI — Tactical Robotic Intelligence & Vision Assistant. See. Think. Act.';

function toggleTheme() {
  const root = document.documentElement;
  const nextTheme = root.classList.contains('dark') ? 'light' : 'dark';

  root.classList.toggle('dark', nextTheme === 'dark');
  root.style.colorScheme = nextTheme;
  localStorage.setItem('triva-theme', nextTheme);
}

export default function Home() {
  return (
    <main className="site-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-two" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="TRIVA AI home">
          <img
            className="brand-logo brand-logo-light"
            src="/triva-ai-logo-horizontal-light.png"
            alt={brandAlt}
          />
          <img
            className="brand-logo brand-logo-dark"
            src="/triva-ai-logo-horizontal-dark.png"
            alt={brandAlt}
          />
        </a>

        <div className="header-actions">
          <span className="build-status">
            <span className="status-dot" />
            Phase 1
          </span>
          <Button
            variant="outline"
            size="icon-lg"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            title="Toggle light and dark theme"
          >
            <Sun className="theme-icon sun-icon" aria-hidden="true" />
            <Moon className="theme-icon moon-icon" aria-hidden="true" />
          </Button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span>Embodied intelligence</span>
            <span className="eyebrow-rule" />
            <span>Coming soon</span>
          </div>

          <h1>
            Intelligence is about to
            <span> step into the real world.</span>
          </h1>

          <p className="hero-description">
            TRIVA AI is building a JARVIS-inspired robotic assistant designed
            to see, think, communicate, and act in the physical world.
          </p>

          <div className="hero-actions">
            <a className="primary-action" href="#mission">
              Discover the mission
              <ArrowDown aria-hidden="true" />
            </a>
            <div className="domain-lockup">
              <span className="domain-label">Future home</span>
              <span>triva-ai.in</span>
            </div>
          </div>
        </div>

        <div className="vision-core" aria-label="TRIVA AI prototype status">
          <div className="core-orbit orbit-outer" />
          <div className="core-orbit orbit-middle" />
          <div className="core-orbit orbit-inner" />
          <div className="core-scan" />
          <div className="core-center">
            <img
              className="core-logo core-logo-light"
              src="/triva-ai-logo-square-light.png"
              alt={brandAlt}
            />
            <img
              className="core-logo core-logo-dark"
              src="/triva-ai-logo-square-dark.png"
              alt={brandAlt}
            />
          </div>
          <span className="orbit-node node-one" aria-hidden="true" />
          <span className="orbit-node node-two" aria-hidden="true" />
          <div className="core-readout readout-top">
            <span>01</span>
            <p>Prototype active</p>
          </div>
          <div className="core-readout readout-bottom">
            <span>6WD</span>
            <p>Mobile platform</p>
          </div>
        </div>
      </section>

      <section className="mission" id="mission" aria-label="TRIVA AI mission">
        <div className="mission-intro">
          <span className="section-index">01 / Mission</span>
          <p>
            One assistant. Three capabilities. A single goal: make intelligent
            help present in the world around you.
          </p>
        </div>

        <div className="capability-grid">
          <article className="capability-card">
            <span className="capability-number">01</span>
            <h2>See.</h2>
            <p>Perceive people, objects, and the spaces it moves through.</p>
          </article>
          <article className="capability-card">
            <span className="capability-number">02</span>
            <h2>Think.</h2>
            <p>Understand context, communicate naturally, and make decisions.</p>
          </article>
          <article className="capability-card">
            <span className="capability-number">03</span>
            <h2>Act.</h2>
            <p>Move, gesture, and respond through an embodied robotic system.</p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <p>TRIVA AI © 2026</p>
        <p>Tactical Robotic Intelligence &amp; Vision Assistant</p>
        <p>See. Think. Act.</p>
      </footer>
    </main>
  );
}
