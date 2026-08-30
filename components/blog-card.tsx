import { ArrowUpRight, Clock } from 'lucide-react';

import type { BlogPost } from '@/lib/site-content';

export function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <article className={featured ? 'blog-card blog-card-featured' : 'blog-card'}>
      <div className="blog-card-topline"><span>{post.category}</span><span><Clock aria-hidden="true" />{post.readTime}</span></div>
      <div><h3>{post.title}</h3><p>{post.excerpt}</p></div>
      <div className="blog-card-footer"><span>{post.date}</span><a href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>Read article <ArrowUpRight aria-hidden="true" /></a></div>
    </article>
  );
}
