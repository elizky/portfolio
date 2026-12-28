export function GridGuides() {
  return (
    <div className="grid-guides" aria-hidden="true">
      <div className="grid-guides-inner grid-guides-inner--mobile">
        {Array.from({ length: 4 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="grid-guides-inner grid-guides-inner--desktop">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
    </div>
  );
}
