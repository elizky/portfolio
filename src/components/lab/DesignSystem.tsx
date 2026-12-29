import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { designTokens } from '@/lib/design-tokens';
import {
  FilterTabsDemo,
  InteractiveButtons,
  MobileMenuDemo,
  StateStrip,
} from '@/components/lab/DesignSystemDemos';

const { typography, grid, safeMargin, colors } = designTokens;

const COLOR_KEYS = [
  'bg',
  'surface',
  'fg',
  'muted',
  'line',
  'dash',
  'tech',
  'ruler',
] as const;

function Spec({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={['ds-spec', className].filter(Boolean).join(' ')} aria-hidden="true" inert>
      {children}
    </p>
  );
}

function typeSpec(role: {
  fontSize: string;
  fontWeight: number;
  lineHeight: number;
}) {
  return `${role.fontSize} / ${role.fontWeight} / ${role.lineHeight}`;
}

function GridDiagram({
  columns,
  gutter,
  caption,
}: {
  columns: number;
  gutter: string;
  caption: string;
}) {
  return (
    <figure className="min-w-0">
      <div
        className="h-28"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          columnGap: gutter,
        }}
      >
        {Array.from({ length: columns }, (_, index) => (
          <div
            key={index}
            className="bg-surface"
            style={{
              boxShadow:
                'inset 1px 0 0 var(--grid-edge), inset -1px 0 0 var(--grid-edge)',
            }}
          />
        ))}
      </div>
      <figcaption className="ds-meta mt-3">{caption}</figcaption>
    </figure>
  );
}

function Swatch({
  name,
  hex,
}: {
  name: string;
  hex: string;
}) {
  return (
    <figure className="min-w-0">
      <div
        className="aspect-[4/3] rounded-[var(--r-sm)] border border-line"
        style={{ background: hex }}
      />
      <figcaption className="mt-2 flex flex-col gap-0.5">
        <span className="text-[14px] font-medium text-fg">{name}</span>
        <span className="ds-meta">--{name}</span>
        <span className="ds-meta">{hex}</span>
      </figcaption>
    </figure>
  );
}

function Annotated({
  spec,
  children,
}: {
  spec: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="ds-annotated">
      <div>{children}</div>
      <figcaption className="ds-spec mt-2" aria-hidden="true" inert>
        {spec}
      </figcaption>
    </figure>
  );
}

export async function DesignSystem() {
  const t = await getTranslations('designSystem');
  const tLab = await getTranslations('lab');
  const desktop = grid.desktop;
  const mobile = grid.mobile;

  return (
    <div className="lab-page ds-page">
      <p>
        <Link href="/lab" className="nav-link">
          ← {t('back')}
        </Link>
      </p>

      <header className="mt-8 max-w-[36em]">
        <p className="ds-spec mb-2 block md:hidden" aria-hidden="true" inert>
          col 1–4 · font-size: 32px / font-weight: 500
        </p>
        <p className="ds-spec mb-2 hidden md:block lg:hidden" aria-hidden="true" inert>
          col 1–4 · font-size: 40px / font-weight: 500
        </p>
        <p className="ds-spec mb-2 hidden lg:block" aria-hidden="true" inert>
          col 1–7 · font-size: 40px / font-weight: 500
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-fg-muted">
          {tLab('title')}
        </p>
        <h1 className="mt-3 text-[32px] font-medium leading-[1.25] tracking-[-0.02em] text-fg md:text-[40px] md:leading-[1.2]">
          {t('title')}
        </h1>
        <p className="mt-5 text-[20px] font-normal leading-[1.45] text-fg">
          {t('lead')}
        </p>
      </header>

      <section className="ds-section" id="typography">
        <h2 className="ds-section-title">{t('sectionType')}</h2>
        <Spec className="mt-3">
          font-size / font-weight / line-height · JetBrains Mono 10px · color: #525252
        </Spec>
        <div className="mt-8 flex flex-col">
          <div className="border-b border-line py-8">
            <p className="font-sans text-[32px] font-normal leading-[1.25] tracking-[-0.02em] text-fg">
              {t('sansName')} {t('weightRegular')}
            </p>
            <Spec>
              {t('sansName')} · 32px / 400 / 1.25
            </Spec>
          </div>
          <div className="border-b border-line py-8">
            <p className="font-sans text-[32px] font-medium leading-[1.25] tracking-[-0.02em] text-fg">
              {t('sansName')} {t('weightMedium')}
            </p>
            <Spec>
              {t('sansName')} · {typeSpec(typography.sectionH2)}
            </Spec>
          </div>
          <div className="border-b border-line py-8">
            <p className="font-sans text-[32px] font-semibold leading-[1.25] tracking-[-0.02em] text-fg">
              {t('sansName')} {t('weightSemibold')}
            </p>
            <Spec>{t('sansName')} · 32px / 600 / 1.25</Spec>
          </div>
          <div className="border-b border-line py-8">
            <p className="font-mono text-[20px] font-normal leading-[1.45] text-fg">
              {t('monoName')} {t('weightRegular')}
            </p>
            <Spec>{t('monoName')} · 20px / 400 / 1.45</Spec>
          </div>
          <div className="py-8">
            <p className="font-mono text-[20px] font-medium leading-[1.45] text-fg">
              {t('monoName')} {t('weightMedium')}
            </p>
            <Spec>{t('monoName')} · 20px / 500 / 1.45</Spec>
          </div>
        </div>
      </section>

      <section className="ds-section" id="grid">
        <h2 className="ds-section-title">{t('sectionGrid')}</h2>
        <Spec className="mt-3">
          display: grid · grid-template-columns: repeat(12, minmax(0, 1fr)) · gap: 24px ·
          safe-margin: 180px
        </Spec>
        <Spec>
          display: grid · grid-template-columns: repeat(4, minmax(0, 1fr)) · gap: 14px ·
          safe-margin: 20px
        </Spec>
        <div className="mt-8 flex flex-col gap-10">
          <GridDiagram
            columns={desktop.columns}
            gutter={desktop.gutter}
            caption={`${t('gridDesktop')} · ${desktop.container} container · ${desktop.gutter} gutter · ${safeMargin.desktop} safe-margin @ ${desktop.canvas}`}
          />
          <GridDiagram
            columns={mobile.columns}
            gutter={mobile.gutter}
            caption={`${t('gridMobile')} · ${safeMargin.mobile} safe-margin · ${mobile.gutter} gutter`}
          />
        </div>
      </section>

      <section className="ds-section" id="color">
        <h2 className="ds-section-title">{t('sectionColor')}</h2>
        <Spec className="mt-3">background: #1C1C1C · border: 1px solid #2E2E2E</Spec>
        <div className="mt-8">
          <p className="text-[16px] font-medium text-fg">
            {t('colorDark')} · #1C1C1C
          </p>
          <div className="mt-4 grid grid-cols-2 gap-[var(--grid-gutter)] sm:grid-cols-4">
            {COLOR_KEYS.map((key) => (
              <Swatch key={key} name={key} hex={colors.dark[key]} />
            ))}
          </div>
        </div>
      </section>

      <section className="ds-section" id="annotated">
        <h2 className="ds-section-title">{t('sectionAnnotated')}</h2>
        <Spec className="mt-3">display: grid · gap: 40px · background: #1C1C1C</Spec>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <Annotated
            spec={`font-size ${typography.logo.fontSize} / font-weight ${typography.logo.fontWeight} · bg --bg`}
          >
            <span className="brand-link">Izky</span>
          </Annotated>
          <Annotated
            spec={`font-size ${typography.ui.fontSize} / font-weight ${typography.ui.fontWeight} · bg --bg`}
          >
            <span className="nav-link is-active">Lab</span>
          </Annotated>
          <Annotated
            spec={`font-size ${typography.sectionH2.fontSize} / font-weight ${typography.sectionH2.fontWeight} · bg --bg`}
          >
            <span className="text-[32px] font-medium leading-[1.25] tracking-[-0.02em]">
              {t('title')}
            </span>
          </Annotated>
          <Annotated
            spec={`font-size ${typography.meta.fontSize} / font-weight ${typography.meta.fontWeight} · bg --surface`}
          >
            <div className="rounded-[var(--r-sm)] bg-surface px-4 py-5">
              <p className="text-[14px] leading-[1.35] text-fg-muted">
                Waveshare ESP32-S3 touch LCD
              </p>
            </div>
          </Annotated>
        </div>
      </section>

      <section className="ds-section" id="interactive">
        <h2 className="ds-section-title">{t('sectionInteractive')}</h2>
        <Spec className="mt-3">
          :hover → opacity: 0.8 · :click → clipboard · onClick → change view
        </Spec>
        <div className="mt-8 flex flex-col gap-12">
          <InteractiveButtons />
          <StateStrip />
          <FilterTabsDemo />
          <div>
            <p className="ds-meta mb-3">{t('menuPattern')}</p>
            <MobileMenuDemo />
          </div>
        </div>
      </section>
    </div>
  );
}
