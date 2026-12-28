import type { Metadata } from 'next';
import { LabExplorer } from '@/components/lab/LabExplorer';

export const metadata: Metadata = {
  title: 'Lab',
  description:
    'Outside client work: Izkito, vlogs, music, drawings and doodles, and the design system behind this site.',
};

export default function LabPage() {
  return <LabExplorer />;
}
