import { useState } from "react";
import { live } from "../../services/http";
import { GuestChart } from "../charts/GuestChart";

const statusColors = {
  Accepted: "success",
  Pending: "warning",
  Declined: "danger",
};
const statuses = Object.keys(statusColors);

export function Guests({ controller }) {
  const { guests } = controller.event;
  const [filter, setFilter] = useState("");

  // The filter only changes the list. The chart always counts every guest.
  const rows = statuses.map((status) => [
    status,
    guests.filter((guest) => guest.status === status).length,
    statusColors[status],
  ]);
  const visibleGuests = guests.filter(
    (guest) => !filter || guest.status === filter,
  );
  const hasPending = guests.some((guest) => guest.status === "Pending");

  function updateResponse(email, status) {
    const updatedGuests = guests.map((guest) =>
      guest.email === email ? { ...guest, status } : guest,
    );
    controller.save("guests", { guests: updatedGuests });
  }

  function sendReminders() {
    const message = live
      ? "Reminders requested."
      : "Demo only. No reminders sent.";
    controller.save("reminders", {}, message);
  }

  return (
    <>
      <GuestChart rows={rows} count={guests.length} />
      <section className="card border-0 p-3 p-md-4 shadow-sm">
        <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
          <h2 className="h5 fw-semibold me-auto mb-0">
            Guest list{" "}
            <span className="small text-secondary">
              ({visibleGuests.length})
            </span>
          </h2>
          <select
            aria-label="Filter responses"
            className="form-select form-select-sm w-auto"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="">All responses</option>
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
          {controller.planner && (
            <>
              <button
                className="btn btn-sm btn-outline-secondary"
                disabled={!hasPending || controller.busy}
                onClick={sendReminders}
              >
                Send reminders
              </button>
              <button
                className="btn btn-sm btn-primary"
                onClick={() => controller.show("Invite guests")}
              >
                Invite guests
              </button>
            </>
          )}
        </div>
        <ul className="list-group list-group-flush">
          {visibleGuests.map((guest) => {
            const color = statusColors[guest.status] || "secondary";
            return (
              <li
                key={guest.email}
                className="list-group-item d-flex align-items-center justify-content-between gap-2 flex-wrap px-0 py-3"
              >
                <span className="text-break">{guest.email}</span>
                {controller.planner ? (
                  <select
                    className="form-select form-select-sm w-auto"
                    aria-label={"Response for " + guest.email}
                    value={guest.status}
                    disabled={controller.busy}
                    onChange={(event) =>
                      updateResponse(guest.email, event.target.value)
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                ) : (
                  <span
                    className={
                      "badge rounded-pill px-3 py-2 bg-" +
                      color +
                      "-subtle text-" +
                      color +
                      "-emphasis"
                    }
                  >
                    {guest.status}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        {!visibleGuests.length && (
          <p className="mb-0 py-3 text-secondary">
            {guests.length
              ? "No guests match this response."
              : "No guests have been invited yet."}
          </p>
        )}
      </section>
    </>
  );
}
