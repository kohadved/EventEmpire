import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Editor } from "../shared/Editor";
import { EventBanner } from "../events/EventBanner";

export function Layout({ controller }) {
  const navigate = useNavigate();
  const path = useLocation().pathname.slice(1);
  const title = path ? path[0].toUpperCase() + path.slice(1) : "Dashboard";
  function select(id) {
    controller.select(id);
    navigate("/");
  }
  return (
    <div className="bg-light min-vh-100">
      <Navbar controller={controller} select={select} />
      <main className="container py-4">
        <header className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h1 className="h3 fw-semibold mb-0">{title}</h1>
          <div className="d-flex align-items-center gap-3">
            {!controller.planner && (
              <button
                className="btn btn-primary"
                onClick={() => controller.show("Create event")}
              >
                &plus; Create event
              </button>
            )}
          </div>
        </header>

        {controller.event && path !== "events" && (
          <EventBanner controller={controller} />
        )}
        {controller.event ? (
          // Reset page filters when the user switches events.
          <Outlet key={controller.event.id} context={{ controller, select }} />
        ) : (
          <section className="card p-3 mb-3 shadow-sm">
            {controller.planner
              ? "No assigned events."
              : "Create an event to get started."}
          </section>
        )}
        {controller.modal && <Editor controller={controller} />}
      </main>
    </div>
  );
}
