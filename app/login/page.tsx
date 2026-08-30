import type { Metadata } from 'next';

import { AdminLoginPreview } from '@/components/admin-login-preview';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = { title: 'Admin Sign In | TRIVA AI', description: 'Secure founder access to the TRIVA AI publishing studio.' };

export default function LoginPage() {
  return <main className="site-shell login-page"><div className="ambient-grid" aria-hidden="true" /><SiteHeader /><section className="login-layout page-width"><div className="login-context"><span className="micro-label">Admin only</span><h2>The public blog stays open. Publishing stays protected.</h2><p>Only approved founders can access the author dashboard. Visitors never need an account to read the TRIVA AI journal.</p><ul><li>One-time-code sign in</li><li>Approved-email allowlist</li><li>No public registration</li><li>Server-side protection before launch</li></ul></div><AdminLoginPreview /></section></main>;
}
