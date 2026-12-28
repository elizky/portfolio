import type { Metadata } from 'next';
import { SelectedWork } from '@/components/home/SelectedWork';

export const metadata: Metadata = {
  title: 'Work',
};

export default function WorkIndex() {
  return <SelectedWork heading="h1" />;
}
