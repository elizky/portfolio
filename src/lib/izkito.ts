export const IZKITO_HREF = '/lab/izkito';
export const IZKITO_YEAR = '2026';
export const IZKITO_ACCENT = '#00D4FF';
export const IZKITO_STACK =
  'C · ESP-IDF · FreeRTOS · LVGL 9 · ESP-SR WakeNet · Python · whisper.cpp · HTML · CSS · JavaScript · Canvas · Open-Meteo · dolarapi.com';
export const IZKITO_HARDWARE = 'Waveshare ESP32-S3-Touch-LCD-1.83 touch LCD';

export type IzkitoImage = {
  src: string;
  width: number;
  height: number;
};

export const IZKITO_IMAGES = {
  cover: {
    src: '/images/lab/izkito/render-v2-pantallas.webp',
    width: 1600,
    height: 1470,
  },
  editor: {
    src: '/images/lab/izkito/render-v2-editor-caras.webp',
    width: 1600,
    height: 1723,
  },
  shapes: {
    src: '/images/lab/izkito/render-v2-formas-caras.webp',
    width: 1600,
    height: 1909,
  },
  panel: {
    src: '/images/lab/izkito/render-v2-panel-web.webp',
    width: 1600,
    height: 1200,
  },
  architecture: {
    src: '/images/lab/izkito/diagrama-arquitectura.webp',
    width: 1600,
    height: 1003,
  },
  processV1: {
    src: '/images/lab/izkito/diseno-v1-16-estados.webp',
    width: 1600,
    height: 2414,
  },
  processV2: {
    src: '/images/lab/izkito/diseno-v2-pantallas.webp',
    width: 1600,
    height: 1231,
  },
} as const satisfies Record<string, IzkitoImage>;
