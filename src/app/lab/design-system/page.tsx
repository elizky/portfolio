import type { Metadata } from 'next';
import { DesignSystem } from '@/components/lab/DesignSystem';

export const metadata: Metadata = {
  title: 'Design System',
  description:
    'Blueprint Editorial — Schibsted Grotesk, JetBrains Mono, 12-column grid, dark #1C1C1C.',
};

export default function DesignSystemPage() {
  return <DesignSystem />;
}
