export function Ring({ rows, center, label }) {
  const sum = rows.reduce((total, [, value]) => total + value, 0);
  // Each arc starts where the previous one ended. A full circle is 100 units.
  let offset = 0;
  return (
    <div className="position-relative">
      <svg
        width="178"
        height="178"
        fill="none"
        strokeWidth="14"
        viewBox="0 0 120 120"
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r="51"
          stroke="currentColor"
          className="text-body-tertiary"
          opacity="0.3"
        />
        {rows.map(([name, amount, color]) => {
          const length = sum ? (100 * amount) / sum : 0;
          const arc = (
            <circle
              key={name}
              cx="60"
              cy="60"
              r="51"
              stroke="currentColor"
              className={"text-" + color}
              transform="rotate(-90 60 60)"
              pathLength="100"
              strokeDasharray={length + " " + (100 - length)}
              strokeDashoffset={-offset}
            />
          );
          offset += length;
          return arc;
        })}
      </svg>
      <div className="position-absolute top-50 start-50 translate-middle text-center">
        <strong className="fs-4 d-block">{center}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}
export function Legend({ rows, format = String }) {
  return (
    <div className="flex-grow-1">
      {rows.map(([name, amount, color]) => (
        <div className="d-flex align-items-center gap-2 py-2" key={name}>
          <span
            className={"bi bi-circle-fill text-" + color}
            aria-hidden="true"
          />
          {name}
          <b className="ms-auto">{format(amount)}</b>
        </div>
      ))}
    </div>
  );
}
