import { icon } from "../shared/Icon";
export function EventBanner({ controller }) {
  const event = controller.event;
  return (
    <section className="row align-items-center gy-3 bg-white border-start border-4 border-primary shadow-sm rounded-3 p-3 mx-0 mt-0 mb-4">
      <div className="col-lg-5 mt-0">
        <label
          htmlFor="event"
          className="small text-secondary fw-semibold mb-1"
        >
          Current event
        </label>
        <select
          id="event"
          className="form-select fw-semibold bg-light"
          aria-label="Change event"
          value={event.id}
          onChange={(x) => controller.select(x.target.value)}
        >
          {controller.list.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>
      <div className="col-lg-7 mt-lg-0 d-flex flex-wrap gap-3 justify-content-lg-end text-secondary">
        <span>
          {icon("calendar3")}{" "}
          {new Date(event.date + "T12:00").toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
        <span>
          {icon("clock")} {event.time}
        </span>
        <span>
          {icon("geo-alt")} {event.location}
        </span>
      </div>
    </section>
  );
}
