export function GridGuides() {
  return (
    <div className="grid-guides" aria-hidden="true">
      <div className="grid-guides-inner">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
    </div>
  );
}
