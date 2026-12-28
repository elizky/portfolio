import { LabViewScript } from '@/components/lab/LabViewScript';

export default function LabLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LabViewScript />
      {children}
    </>
  );
}
