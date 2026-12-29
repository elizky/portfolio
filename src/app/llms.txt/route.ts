import { SITE_ORIGIN } from '@/lib/site';

const BODY = `# Izky

> Nicolás González (Izky) — frontend engineer in Córdoba, Argentina. I design and build web apps and small experiments with hardware, video and drawing.

## English

Nicolás González is a frontend engineer working at Harley-Davidson, based in Córdoba, Argentina. He designs and builds production web apps (Next.js, React, TypeScript) and personal hardware/software experiments. Site: ${SITE_ORIGIN}

### Work
- [Kinecta](${SITE_ORIGIN}/work/kinecta) — Clinical web app for physiotherapists: patients, training plans and session logs with validations, replacing shared Excel.
- [Calculizky](${SITE_ORIGIN}/work/calculizky) — Personal finance tracker with categories, Argentine credit-card installments (Tarjetizky), ARS/USD/crypto, charts and CSV/XLSM export. Live: https://www.calculizky.com
- [Bitacorizky](${SITE_ORIGIN}/work/bitacorizky) — Private digital journal with photos, location and writing-habit stats. Live: https://www.bitacorizky.com
- [Dividizky](${SITE_ORIGIN}/work/dividizky) — Split shared expenses among friends and settle who pays whom, ready to share on WhatsApp. Live: https://dividizky.izky.dev
- [Fondo Agencia](${SITE_ORIGIN}/work/fondo-agencia) — Brand and landing-page studio co-run with a friend.
- [Fulbito](${SITE_ORIGIN}/work/fulbito) — Private football-7 tool for balanced teams, matchdays and goals.

### Lab
- [Izkito](${SITE_ORIGIN}/lab/izkito) — USB-C desktop companion on a Waveshare ESP32-S3 touch LCD: meetings, alerts, reminders, weather, MEP dollar and focus sessions.
- [Fantasmita drawings](${SITE_ORIGIN}/lab/drawings) — Original Sketchbook illustrations and character studies.
- [Design System](${SITE_ORIGIN}/lab/design-system) — Blueprint Editorial: Schibsted Grotesk, JetBrains Mono, 12-column grid, dark #1C1C1C.

## Español

Nicolás González es ingeniero frontend, trabaja en Harley-Davidson y vive en Córdoba, Argentina. Diseña y desarrolla apps web en producción (Next.js, React, TypeScript) y experimentos personales de hardware y software. Sitio: ${SITE_ORIGIN}

### Trabajo
- [Kinecta](${SITE_ORIGIN}/work/kinecta) — App web clínica para fisioterapeutas: pacientes, planes y sesiones con validaciones, en lugar de Excel compartido.
- [Calculizky](${SITE_ORIGIN}/work/calculizky) — Finanzas personales con categorías, cuotas (Tarjetizky), ARS/USD/cripto, gráficos y exportación CSV/XLSM. https://www.calculizky.com
- [Bitacorizky](${SITE_ORIGIN}/work/bitacorizky) — Diario digital privado con fotos, ubicación y hábitos de escritura. https://www.bitacorizky.com
- [Dividizky](${SITE_ORIGIN}/work/dividizky) — Divide gastos entre amigos y calcula quién le paga a quién, para mandar por WhatsApp. https://dividizky.izky.dev
- [Fondo Agencia](${SITE_ORIGIN}/work/fondo-agencia) — Estudio de marcas y landings que tiene con un amigo.
- [Fulbito](${SITE_ORIGIN}/work/fulbito) — Herramienta privada de fútbol 7: equipos parejos, fechas y goles.

### Lab
- [Izkito](${SITE_ORIGIN}/lab/izkito) — Compañero de escritorio por USB-C en un Waveshare ESP32-S3 touch LCD: reuniones, avisos, pendientes, clima, dólar MEP y concentración.
- [Dibujos del Fantasmita](${SITE_ORIGIN}/lab/drawings) — Ilustraciones originales en Sketchbook y estudios de personaje.
- [Design System](${SITE_ORIGIN}/lab/design-system) — Blueprint Editorial: Schibsted Grotesk, JetBrains Mono, grilla de 12 columnas, dark #1C1C1C.

## Contact

- Email: nigd22@gmail.com
- LinkedIn: https://www.linkedin.com/in/nicogonzalez22/
- GitHub: https://github.com/elizky
- Canonical site: ${SITE_ORIGIN}
`;

export function GET() {
  return new Response(BODY, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
