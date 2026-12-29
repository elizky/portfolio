const SKELETON = [
  { lg: 3, sm: 2, w: 3, h: 4 },
  { lg: 6, sm: 4, w: 16, h: 9 },
  { lg: 3, sm: 2, w: 1, h: 1 },
  { lg: 6, sm: 4, w: 4, h: 3 },
  { lg: 3, sm: 2, w: 3, h: 4 },
  { lg: 3, sm: 2, w: 1, h: 1 },
] as const;

export default function DrawingsLoading() {
  return (
    <div className="lab-page" aria-busy="true">
      <div className="mt-20 h-8 w-40 bg-surface" />
      <div className="mt-8 h-10 w-72 bg-surface" />
      <div className="drawings-grid mt-16">
        {SKELETON.map((item, index) => (
          <div
            key={index}
            className="drawing drawing-skel"
            style={{
              ['--span-lg' as string]: item.lg,
              ['--span-sm' as string]: item.sm,
              ['--w' as string]: item.w,
              ['--h' as string]: item.h,
            }}
          >
            <div className="drawing-frame drawing-skel-frame" />
            <div className="drawing-skel-cap" />
          </div>
        ))}
      </div>
    </div>
  );
}
