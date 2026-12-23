import { useState } from "react";
import { vendors } from "../../models/catalog";
import { money } from "../../models/event";
import { icon } from "../shared/Icon";
export function Vendors({ controller }) {
  const event = controller.event;
  const [query, setQuery] = useState(""),
    [cap, setCap] = useState(""),
    [available, setAvailable] = useState(true);

  // Sample availability uses a different closed weekday for each vendor.
  const rows = vendors.filter(
    ([name, service, city, price], i) =>
      [name, service, city]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (!cap || price <= cap) &&
      (!available || new Date(event.date).getUTCDay() !== i),
  );
  function update(name, status) {
    const list = event.vendors.filter((x) => x.name !== name);
    controller.save("vendors", {
      vendors: status ? [...list, { name, status }] : list,
    });
  }

  return (
    <>
      <section className="card border-0 p-3 mb-3 shadow-sm">
        <h2 className="h5 fw-semibold">Vendor directory</h2>
        <p className="text-secondary small">
          Sample listings and availability for {event.date}
        </p>
        <div className="d-flex flex-wrap gap-3 align-items-center">
          <input
            className="form-control w-auto"
            aria-label="Search vendors"
            placeholder="Name, service or city"
            onChange={(x) => setQuery(x.target.value)}
          />
          <input
            className="form-control w-auto"
            aria-label="Maximum price"
            type="number"
            min="0"
            placeholder="Maximum price"
            onChange={(x) => setCap(x.target.value)}
          />
          <label>
            <input
              className="form-check-input"
              type="checkbox"
              checked={available}
              onChange={() => setAvailable(!available)}
            />{" "}
            Available on event date
          </label>
        </div>
      </section>
      {!rows.length && <p>No matches. Try changing the filters.</p>}
      <div className="row row-cols-1 row-cols-md-2 g-3">
        {rows.map(([name, service, city, price]) => {
          return (
            <div className="col" key={name}>
              <section className="card border-0 h-100 p-3 p-md-4 shadow-sm">
                <h2 className="h5">{name}</h2>
                <p>
                  {service} · {city} · {money(price)}
                </p>
                {controller.planner && (
                  <>
                    <select
                      aria-label={"Booking for " + name}
                      className="form-select mt-auto mb-3"
                      disabled={controller.busy}
                      value={
                        event.vendors.find((x) => x.name === name)?.status || ""
                      }
                      onChange={(x) => update(name, x.target.value)}
                    >
                      <option value="">Unassigned</option>
                      {[
                        "Shortlisted",
                        "Contacted",
                        "Booked",
                        "Completed",
                        "Paid",
                      ].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <a
                      href={
                        "mailto:" +
                        name.replaceAll(" ", "") +
                        "@example.com?subject=" +
                        encodeURIComponent(event.name)
                      }
                    >
                      Draft email {icon("envelope")}
                    </a>
                  </>
                )}
              </section>
            </div>
          );
        })}
      </div>
    </>
  );
}
