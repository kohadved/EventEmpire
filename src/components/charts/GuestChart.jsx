import { Ring, Legend } from "./Ring";
export function GuestChart({ rows, count }) {
  return (
    <section className="card border-0 p-3 p-md-4 mb-3 shadow-sm">
      <h2 className="h5 fw-semibold">RSVP overview</h2>
      <div className="col-lg-6 mx-auto d-flex flex-column flex-sm-row align-items-sm-center gap-4 text-center">
        <Ring rows={rows} center={count} label="Guests" />
        <Legend rows={rows} />
      </div>
    </section>
  );
}
