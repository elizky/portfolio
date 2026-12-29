export const IZKITO_HREF = '/lab/izkito';
export const IZKITO_YEAR = '2026';
export const IZKITO_ACCENT = '#00D4FF';
export const IZKITO_STACK =
  'C · ESP-IDF · FreeRTOS · LVGL 9 · ESP-SR WakeNet · Python · whisper.cpp · HTML · CSS · JavaScript · Canvas · Open-Meteo · dolarapi.com';
export const IZKITO_HARDWARE = 'Waveshare ESP32-S3-Touch-LCD-1.83';

export type IzkitoImage = {
  src: string;
  srcEn: string;
  width: number;
  height: number;
};

export function izkitoSrc(image: IzkitoImage, locale: string) {
  return locale === 'en' ? image.srcEn : image.src;
}

export const IZKITO_IMAGES = {
  cover: {
    src: '/images/lab/izkito/render-v2-pantallas.webp',
    srcEn: '/images/lab/izkito/render-v2-pantallas-en.webp',
    width: 2240,
    height: 2058,
  },
  editor: {
    src: '/images/lab/izkito/render-v2-editor-caras.webp',
    srcEn: '/images/lab/izkito/render-v2-editor-caras-en.webp',
    width: 1600,
    height: 1723,
  },
  shapes: {
    src: '/images/lab/izkito/render-v2-formas-caras.webp',
    srcEn: '/images/lab/izkito/render-v2-formas-caras-en.webp',
    width: 1600,
    height: 1909,
  },
  panel: {
    src: '/images/lab/izkito/render-v2-panel-web.webp',
    srcEn: '/images/lab/izkito/render-v2-panel-web-en.webp',
    width: 2800,
    height: 2100,
  },
  architecture: {
    src: '/images/lab/izkito/diagrama-arquitectura.webp',
    srcEn: '/images/lab/izkito/diagrama-arquitectura-en.webp',
    width: 3000,
    height: 1572,
  },
  processV1: {
    src: '/images/lab/izkito/diseno-v1-16-estados.webp',
    srcEn: '/images/lab/izkito/diseno-v1-16-estados-en.webp',
    width: 1600,
    height: 2414,
  },
  processV2: {
    src: '/images/lab/izkito/diseno-v2-pantallas.webp',
    srcEn: '/images/lab/izkito/diseno-v2-pantallas-en.webp',
    width: 1600,
    height: 1231,
  },
} as const satisfies Record<string, IzkitoImage>;
