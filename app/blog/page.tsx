import type { Metadata } from 'next';

import { BlogCard } from '@/components/blog-card';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { blogPosts } from '@/lib/site-content';

export const metadata: Metadata = { title: 'Build Journal | TRIVA AI', description: 'Follow the TRIVA AI Phase 1 build through practical notes, tutorials, decisions, and lessons.' };

export default function BlogPage() {
  return (
    <main className="site-shell"><div className="ambient-grid inner-grid" aria-hidden="true" /><SiteHeader />
      <section className="page-hero page-width"><span className="micro-label">Build journal</span><h1>How we are building <span>TRIVA AI.</span></h1><p>Practical notes, tutorials, decisions, and lessons from the journey toward an embodied robotic assistant.</p></section>
      <section className="blog-index page-width"><div className="journal-bar"><span>Latest from Phase 1</span><p>{blogPosts.length} articles</p></div><div className="blog-grid"><BlogCard post={blogPosts[0]} featured />{blogPosts.slice(1).map((post) => <BlogCard key={post.slug} post={post} />)}</div></section>
      <section className="newsletter-panel page-width"><div><span className="micro-label">More build notes are coming</span><h2>Follow the experiment, not just the result.</h2><p>New entries will document prototype changes, technical lessons, and the decisions behind each subsystem.</p></div><a className="primary-button" href="/contact">Stay in touch</a></section>
      <SiteFooter />
    </main>
  );
}
