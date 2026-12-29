const MOBILE_MARKS = ['01', '02', '03', '04'] as const;
const DESKTOP_MARKS = [
  '01',
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '09',
  '10',
  '11',
  '12',
] as const;

export function ColumnRuler() {
  return (
    <div className="column-ruler" aria-hidden="true" inert>
      <div className="column-ruler-inner column-ruler-inner--mobile">
        {MOBILE_MARKS.map((mark) => (
          <span key={mark}>{mark}</span>
        ))}
      </div>
      <div className="column-ruler-inner column-ruler-inner--desktop">
        {DESKTOP_MARKS.map((mark) => (
          <span key={mark}>{mark}</span>
        ))}
      </div>
    </div>
  );
}
