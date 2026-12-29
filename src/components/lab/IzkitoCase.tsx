import type { ReactNode } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import {
  IZKITO_ACCENT,
  IZKITO_HARDWARE,
  IZKITO_IMAGES,
  IZKITO_STACK,
  IZKITO_YEAR,
  izkitoSrc,
  type IzkitoImage,
} from '@/lib/izkito';
import { MediaSlot } from '@/components/work/MediaSlot';
import { BrandName } from '@/components/work/BrandName';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';

const SIZES_FULL = '(min-width: 1280px) 1080px, 100vw';
const SIZES_LEFT = '(min-width: 1280px) 528px, (min-width: 1024px) 50vw, 100vw';
const SIZES_RIGHT =
  '(min-width: 1280px) 436px, (min-width: 1024px) 38vw, 100vw';
const NOTE_MOBILE = 'col 1–4 · contain · bg: #232323';

const CHAPTER = {
  context: '01 · CONTEXT',
  problem: '02 · PROBLEM',
  built: '03 · SOLUTION',
  architecture: '04 · ARCHITECTURE',
  process: '05 · PROCESS',
  challenges: '06 · NOTES',
} as const;

function ratio(image: IzkitoImage) {
  return `${image.width} / ${image.height}`;
}

function Chapter({
  cota,
  title,
  children,
}: {
  cota: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="site-grid items-start gap-y-3">
      <h2 className="col-span-4 text-[22px] font-medium tracking-[-0.02em] lg:col-span-3">
        <BlueprintNote className="mb-2 block md:hidden whitespace-nowrap">
          {cota}
        </BlueprintNote>
        <BlueprintNote className="mb-2 hidden md:block lg:hidden whitespace-nowrap">
          {`${cota} · col 1–4`}
        </BlueprintNote>
        <BlueprintNote className="mb-2 hidden lg:block whitespace-nowrap">
          {`${cota} · col 1–3`}
        </BlueprintNote>
        {title}
      </h2>
      <BlueprintNote className="bp-note-empty col-span-1 hidden lg:block whitespace-nowrap">
        empty · 4
      </BlueprintNote>
      <div className="col-span-4 max-w-[40em] lg:col-span-8">
        <BlueprintNote className="mb-2 hidden lg:block">
          col 5–12 · max-width: 40em · line-height: 1.6
        </BlueprintNote>
        {children}
      </div>
    </section>
  );
}

export function IzkitoCase() {
  const locale = useLocale();
  const tLab = useTranslations('lab');
  const tWork = useTranslations('work');
  const tCase = useTranslations('cases.izkito');
  const context = tCase.raw('context');
  const contextParas = Array.isArray(context) ? context : [context];
  const built = tCase.raw('built') as string[];
  const timeline = tCase.raw('timeline') as { when: string; body: string }[];
  const challenges = tCase.raw('challenges') as {
    title: string;
    body: string;
  }[];

  return (
    <article className="section-pad">
      <Link href="/lab" className="ed-cta">
        ← {tLab('caseBack')}
      </Link>

      <div className="site-grid mt-10 items-start gap-y-8">
        <div className="col-span-4 lg:col-span-7">
          <Bp from="lg" m="col 1–4" d="col 1–7" className="mb-2" />
          <h1 className="text-[32px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">
            <BrandName name={tLab('izkito.name')} accent={IZKITO_ACCENT} />
          </h1>
          <BlueprintNote className="mt-2 block whitespace-nowrap">
            {`::first-letter { color: ${IZKITO_ACCENT} }`}
          </BlueprintNote>
          <p className="mt-3 text-[20px] leading-[1.45] text-fg-muted">
            {tCase('subtitle')}
          </p>
        </div>

        <BlueprintNote className="bp-note-empty col-span-1 hidden lg:block whitespace-nowrap">
          empty · 8
        </BlueprintNote>

        <dl className="col-span-4 min-w-0 lg:col-span-4">
          <Bp
            from="lg"
            m="flex · justify-between · border-bottom: 1px solid #2E2E2E"
            d="col 9–12 · label left · value right"
            className="mb-2"
          />
          <div className="meta-row">
            <dt className="ed-meta shrink-0">{tWork('role')}</dt>
            <dd className="min-w-0 text-right text-[15px] leading-[1.35]">
              {tCase('role')}
            </dd>
          </div>
          <div className="meta-row">
            <dt className="ed-meta shrink-0">{tWork('year')}</dt>
            <dd className="min-w-0 text-right text-[15px] leading-[1.35]">
              {IZKITO_YEAR}
            </dd>
          </div>
          <div className="meta-row">
            <dt className="ed-meta shrink-0">{tWork('stack')}</dt>
            <dd className="min-w-0 text-right font-mono text-[12px] leading-[1.5] break-words text-fg-muted">
              {IZKITO_STACK}
            </dd>
          </div>
          <div className="meta-row">
            <dt className="ed-meta shrink-0">{tLab('hardware')}</dt>
            <dd className="min-w-0 text-right font-mono text-[12px] leading-[1.5] break-words text-fg-muted">
              {IZKITO_HARDWARE}
            </dd>
          </div>
        </dl>
      </div>

      <div className="site-grid mt-12 md:mt-16">
        <MediaSlot
          label={tCase('coverAlt')}
          className="col-span-4 lg:col-span-12"
          ratio={ratio(IZKITO_IMAGES.cover)}
          src={izkitoSrc(IZKITO_IMAGES.cover, locale)}
          alt={tCase('coverAlt')}
          legend={tCase('coverCaption')}
          fit="contain"
          sizes={SIZES_FULL}
          priority
        />
        <Bp
          from="lg"
          m="col 1–4 · contain · bg: #232323"
          d="col 1–12 · contain · bg: #232323"
          className="col-span-4 mt-2"
        />
      </div>

      <div className="mt-14 space-y-12 md:mt-20 md:space-y-16">
        <Chapter cota={CHAPTER.context} title={tWork('context')}>
          {contextParas.map((paragraph: string) => (
            <p
              key={paragraph.slice(0, 32)}
              className="mt-4 text-[16px] leading-[1.6] text-fg-muted first:mt-0"
            >
              {paragraph}
            </p>
          ))}
        </Chapter>
        <Chapter cota={CHAPTER.problem} title={tWork('problem')}>
          {(tCase.raw('problem') as string[]).map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="mt-4 text-[16px] leading-[1.6] text-fg-muted first:mt-0"
            >
              {paragraph}
            </p>
          ))}
        </Chapter>
        <Chapter cota={CHAPTER.built} title={tWork('built')}>
          {built.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="mt-4 text-[16px] leading-[1.6] text-fg-muted first:mt-0"
            >
              {paragraph}
            </p>
          ))}
        </Chapter>
        <Chapter cota={CHAPTER.architecture} title={tLab('architecture')}>
          {(tCase.raw('architecture') as string[]).map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="mt-4 text-[16px] leading-[1.6] text-fg-muted first:mt-0"
            >
              {paragraph}
            </p>
          ))}
        </Chapter>
      </div>

      <div className="site-grid mt-10 md:mt-12">
        <MediaSlot
          label={tCase('architectureAlt')}
          className="col-span-4 lg:col-span-12"
          ratio={ratio(IZKITO_IMAGES.architecture)}
          src={izkitoSrc(IZKITO_IMAGES.architecture, locale)}
          alt={tCase('architectureAlt')}
          legend={tCase('architectureCaption')}
          fit="contain"
          sizes={SIZES_FULL}
        />
        <Bp
          from="lg"
          m="col 1–4 · diagram · contain"
          d="col 1–12 · diagram · contain"
          className="col-span-4 mt-2"
        />
      </div>

      <div className="mt-14 md:mt-20">
        <Chapter cota={CHAPTER.process} title={tLab('process')}>
          <ol className="space-y-6">
            {timeline.map((item) => (
              <li key={item.when}>
                <p className="ed-meta">{item.when}</p>
                <p className="mt-2 text-[16px] leading-[1.6] text-fg-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </Chapter>
      </div>

      <div className="site-grid mt-10 items-start gap-y-6 md:mt-12">
        <MediaSlot
          label={tCase('processV1Alt')}
          className="col-span-4 lg:col-span-6"
          ratio={ratio(IZKITO_IMAGES.processV1)}
          note="col 1–6 · V1 mockup · contain"
          noteMobile={NOTE_MOBILE}
          src={izkitoSrc(IZKITO_IMAGES.processV1, locale)}
          sizes={SIZES_LEFT}
          alt={tCase('processV1Alt')}
          legend={tCase('processV1Caption')}
          fit="contain"
          sizes="(min-width: 1280px) 528px, (min-width: 1024px) 50vw, 100vw"
        />
        <BlueprintNote className="bp-note-empty col-span-1 hidden lg:block whitespace-nowrap">
          empty · 7
        </BlueprintNote>
        <MediaSlot
          label={tCase('processV2Alt')}
          className="col-span-4 lg:col-span-5 lg:col-start-8 lg:mt-20"
          ratio={ratio(IZKITO_IMAGES.processV2)}
          note="col 8–12 · V2 mockup · +80"
          noteMobile={NOTE_MOBILE}
          src={izkitoSrc(IZKITO_IMAGES.processV2, locale)}
          sizes={SIZES_RIGHT}
          alt={tCase('processV2Alt')}
          legend={tCase('processV2Caption')}
          fit="contain"
          sizes="(min-width: 1280px) 436px, (min-width: 1024px) 38vw, 100vw"
        />
      </div>

      <div className="mt-14 md:mt-20">
        <Chapter cota={CHAPTER.challenges} title={tLab('challenges')}>
          <ol className="space-y-6">
            {challenges.map((item) => (
              <li key={item.title}>
                <p className="text-[15px] font-medium leading-[1.35] text-fg">
                  {item.title}
                </p>
                <p className="mt-2 text-[16px] leading-[1.6] text-fg-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </Chapter>
      </div>

      <div className="site-grid mt-14 items-start gap-y-6 md:mt-20">
        <MediaSlot
          label={tCase('galleryEditorAlt')}
          className="col-span-4 lg:col-span-6"
          ratio={ratio(IZKITO_IMAGES.editor)}
          note="col 1–6 · editor render · contain"
          noteMobile={NOTE_MOBILE}
          src={izkitoSrc(IZKITO_IMAGES.editor, locale)}
          sizes={SIZES_LEFT}
          alt={tCase('galleryEditorAlt')}
          legend={tCase('galleryEditorCaption')}
          fit="contain"
          sizes="(min-width: 1280px) 528px, (min-width: 1024px) 50vw, 100vw"
        />
        <BlueprintNote className="bp-note-empty col-span-1 hidden lg:block whitespace-nowrap">
          empty · 7
        </BlueprintNote>
        <MediaSlot
          label={tCase('galleryShapesAlt')}
          className="col-span-4 lg:col-span-5 lg:col-start-8 lg:mt-20"
          ratio={ratio(IZKITO_IMAGES.shapes)}
          note="col 8–12 · shapes render · +80"
          noteMobile={NOTE_MOBILE}
          src={izkitoSrc(IZKITO_IMAGES.shapes, locale)}
          sizes={SIZES_RIGHT}
          alt={tCase('galleryShapesAlt')}
          legend={tCase('galleryShapesCaption')}
          fit="contain"
          sizes="(min-width: 1280px) 436px, (min-width: 1024px) 38vw, 100vw"
        />
        <MediaSlot
          label={tCase('galleryPanelAlt')}
          className="col-span-4 lg:col-span-12"
          ratio={ratio(IZKITO_IMAGES.panel)}
          note="col 1–12 · panel render · contain"
          noteMobile={NOTE_MOBILE}
          src={izkitoSrc(IZKITO_IMAGES.panel, locale)}
          alt={tCase('galleryPanelAlt')}
          legend={tCase('galleryPanelCaption')}
          fit="contain"
          sizes={SIZES_FULL}
        />
      </div>

      <div className="mt-16 border-t border-line pt-8 md:mt-20">
        <Bp
          m="LAB · justify-end · text-align: right · border-top: 1px solid #2E2E2E"
          d="LAB · justify-end · text-align: right"
          className="mb-3"
        />
        <p className="flex justify-end">
          <Link href="/lab" className="ed-cta">
            {tLab('title')} →
          </Link>
        </p>
      </div>
    </article>
  );
}
