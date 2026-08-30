import { ArrowLeft, Clock } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { blogPosts } from '@/lib/site-content';

export function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return { title: 'Article not found | TRIVA AI' };
  return { title: `${post.title} | TRIVA AI`, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: 'article', images: [] }, twitter: { card: 'summary', title: post.title, description: post.excerpt, images: [] } };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return (
    <main className="site-shell"><SiteHeader />
      <article className="article page-width">
        <a className="article-back" href="/blog"><ArrowLeft aria-hidden="true" />Back to journal</a>
        <header className="article-header"><div className="article-meta"><span>{post.category}</span><span><Clock aria-hidden="true" />{post.readTime}</span></div><h1>{post.title}</h1><p>{post.excerpt}</p><div className="article-byline"><span>Written by {post.author}</span><span>{post.date}</span></div></header>
        <div className="article-layout"><aside><span>In this article</span>{post.sections.map((section, index) => <a key={section.heading} href={`#section-${index + 1}`}>{String(index + 1).padStart(2, '0')} {section.heading}</a>)}</aside><div className="article-body">{post.sections.map((section, index) => <section id={`section-${index + 1}`} key={section.heading}><span className="section-index">{String(index + 1).padStart(2, '0')}</span><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}</section>)}</div></div>
      </article>
      <SiteFooter />
    </main>
  );
}
