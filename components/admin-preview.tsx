'use client';

import { ArrowLeft, Eye, FilePlus2, LogOut, Pencil, Save, Trash2 } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';

import { blogPosts } from '@/lib/site-content';

type EditorPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  content: string;
  status: 'Published' | 'Draft';
  updated: string;
};

const initialPosts: EditorPost[] = blogPosts.map((post, index) => ({
  id: String(index + 1), title: post.title, slug: post.slug, excerpt: post.excerpt,
  category: post.category,
  content: post.sections.map((section) => `${section.heading}\n\n${section.paragraphs.join('\n\n')}`).join('\n\n'),
  status: 'Published', updated: 'Today',
}));

const emptyDraft: EditorPost = {
  id: '', title: '', slug: '', excerpt: '', category: 'Build log', content: '', status: 'Draft', updated: 'Just now',
};

export function AdminPreview() {
  const [posts, setPosts] = useState(initialPosts);
  const [editor, setEditor] = useState<EditorPost | null>(null);
  const [notice, setNotice] = useState('');
  const publishedCount = useMemo(() => posts.filter((post) => post.status === 'Published').length, [posts]);

  function savePost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor) return;
    const next = { ...editor, id: editor.id || crypto.randomUUID(), updated: 'Just now' };
    setPosts((items) => items.some((item) => item.id === next.id) ? items.map((item) => item.id === next.id ? next : item) : [next, ...items]);
    setEditor(null);
    setNotice(`${next.title || 'Draft'} saved in this local preview.`);
  }

  function removePost(id: string) {
    setPosts((items) => items.filter((item) => item.id !== id));
    setNotice('Post removed from this local preview.');
  }

  if (editor) {
    return (
      <div className="admin-shell">
        <aside className="admin-sidebar">
          <a className="admin-brand" href="/"><img src="/triva-ai-logo-square-dark.png" alt="TRIVA AI" /></a>
          <button className="admin-side-link is-active" onClick={() => setEditor(null)}><ArrowLeft aria-hidden="true" />All posts</button>
          <a className="admin-side-link" href="/blog"><Eye aria-hidden="true" />View blog</a>
          <a className="admin-side-link admin-signout" href="/login"><LogOut aria-hidden="true" />Sign out</a>
        </aside>
        <main className="admin-main">
          <div className="admin-toolbar"><div><span className="micro-label">Author studio</span><h1>{editor.id ? 'Edit article' : 'Create article'}</h1></div><span className="preview-pill">Local preview</span></div>
          <form className="editor-form" onSubmit={savePost}>
            <div className="editor-grid">
              <label className="field field-wide">Title<input required value={editor.title} onChange={(event) => setEditor({ ...editor, title: event.target.value, slug: editor.id ? editor.slug : event.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') })} /></label>
              <label className="field">Slug<input required value={editor.slug} onChange={(event) => setEditor({ ...editor, slug: event.target.value })} /></label>
              <label className="field">Category<select value={editor.category} onChange={(event) => setEditor({ ...editor, category: event.target.value })}><option>Build log</option><option>How we build</option><option>Vision</option><option>Update</option></select></label>
              <label className="field field-wide">Short description<textarea required rows={3} value={editor.excerpt} onChange={(event) => setEditor({ ...editor, excerpt: event.target.value })} /></label>
              <label className="field field-wide">Article content<textarea required rows={14} value={editor.content} onChange={(event) => setEditor({ ...editor, content: event.target.value })} placeholder="Write the article here. Use blank lines between paragraphs." /></label>
              <label className="field">Publishing status<select value={editor.status} onChange={(event) => setEditor({ ...editor, status: event.target.value as EditorPost['status'] })}><option>Draft</option><option>Published</option></select></label>
            </div>
            <div className="editor-actions"><button className="secondary-button" type="button" onClick={() => setEditor(null)}>Cancel</button><button className="primary-button" type="submit"><Save aria-hidden="true" />Save article</button></div>
          </form>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/"><img src="/triva-ai-logo-square-dark.png" alt="TRIVA AI" /></a>
        <button className="admin-side-link is-active"><Pencil aria-hidden="true" />Posts</button>
        <a className="admin-side-link" href="/blog"><Eye aria-hidden="true" />View blog</a>
        <a className="admin-side-link admin-signout" href="/login"><LogOut aria-hidden="true" />Sign out</a>
      </aside>
      <main className="admin-main">
        <div className="admin-toolbar"><div><span className="micro-label">Author studio</span><h1>Blog dashboard</h1><p>Welcome back, Varun.</p></div><button className="primary-button" onClick={() => setEditor({ ...emptyDraft })}><FilePlus2 aria-hidden="true" />New article</button></div>
        <div className="preview-banner"><strong>Local preview mode</strong><span>Editing works for demonstration, but changes reset when this page refreshes. Secure storage will be connected after approval.</span></div>
        {notice ? <p className="admin-notice">{notice}</p> : null}
        <div className="admin-stats"><article><span>Published</span><strong>{publishedCount}</strong></article><article><span>Drafts</span><strong>{posts.length - publishedCount}</strong></article><article><span>Total articles</span><strong>{posts.length}</strong></article></div>
        <div className="post-table-wrap">
          <div className="post-table-heading"><h2>All articles</h2><span>{posts.length} total</span></div>
          <div className="post-table" role="table" aria-label="Blog posts">
            {posts.map((post) => (
              <div className="post-row" role="row" key={post.id}>
                <div className="post-title-cell"><span>{post.category}</span><strong>{post.title}</strong><small>Updated {post.updated}</small></div>
                <span className={post.status === 'Published' ? 'status-badge published' : 'status-badge'}>{post.status}</span>
                <div className="post-actions"><button onClick={() => setEditor({ ...post })} aria-label={`Edit ${post.title}`}><Pencil aria-hidden="true" /></button><button onClick={() => removePost(post.id)} aria-label={`Delete ${post.title}`}><Trash2 aria-hidden="true" /></button></div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
