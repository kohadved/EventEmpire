import { icon } from "../shared/Icon";

export function EventList({ controller, select }) {
  // Editing targets the selected event without leaving the list.
  function openEditor(id, action) {
    controller.select(id);
    controller.show(action);
  }
  return (
    <div className="list-group shadow-sm">
      {controller.list.map((event) => (
        <section
          className="list-group-item border-0 border-bottom p-3 p-md-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
          key={event.id}
        >
          <div>
            <h2 className="h5 mb-2">
              <button
                className="btn btn-link text-decoration-none text-start fw-semibold p-0"
                onClick={() => select(event.id)}
              >
                {event.name} {icon("arrow-right")}
              </button>
            </h2>
            <div className="d-flex flex-wrap gap-3 text-secondary small">
              <span>
                {icon("calendar3")} {event.date}
              </span>
              <span>
                {icon("clock")} {event.time}
              </span>
              <span>
                {icon("geo-alt")} {event.location}
              </span>
            </div>
          </div>
          {!controller.planner && (
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => openEditor(event.id, "Edit event")}
              >
                {icon("pencil")} Edit
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => openEditor(event.id, "Delete event")}
              >
                {icon("trash")} Delete
              </button>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
