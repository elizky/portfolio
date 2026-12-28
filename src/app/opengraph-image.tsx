import { ImageResponse } from 'next/og';

export const alt = 'Nicolás González — Izky';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          backgroundColor: '#1C1C1C',
          color: '#EDEDED',
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#9B9B9B',
          }}
        >
          Izky
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          Nicolás González — Izky
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 28,
            fontWeight: 400,
            color: '#9B9B9B',
          }}
        >
          Frontend engineer
        </div>
      </div>
    ),
    size,
  );
}
