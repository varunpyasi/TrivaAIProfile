import type { Metadata } from 'next';

import { AdminPreview } from '@/components/admin-preview';

export const metadata: Metadata = { title: 'Author Studio | TRIVA AI', robots: { index: false, follow: false } };

export default function AdminPage() { return <AdminPreview />; }
