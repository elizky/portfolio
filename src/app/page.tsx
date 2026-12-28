import { ContactBlock } from '@/components/home/ContactBlock';
import { Hero } from '@/components/home/Hero';
import { LabTeaser } from '@/components/home/LabTeaser';
import { SelectedWork } from '@/components/home/SelectedWork';

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <LabTeaser />
      <ContactBlock />
    </>
  );
}
