import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { icon } from "../shared/Icon";
import { live, logout } from "../../services/session";

export function Navbar({ controller, select }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["/", "Dashboard"],
    ["/events", "Events"],
    controller.planner ? ["/vendors", "Vendors"] : ["/planners", "Planners"],
    ["/guests", "Guests"],
    ["/budget", "Budget"],
  ];

  function changeRole(event) {
    controller.switchRole(event.target.value);
    // The previous event may not be available to the new role.
    select("");
    setOpen(false);
  }

  return (
    <nav
      className="navbar navbar-expand-xl navbar-dark bg-primary shadow-sm py-3"
      aria-label="Main navigation"
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold me-4"
          to="/"
          onClick={() => setOpen(false)}
        >
          {icon("calendar-heart-fill")} Eventempire
        </Link>
        <button
          type="button"
          className="navbar-toggler"
          aria-controls="mainMenu"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div
          id="mainMenu"
          className={"collapse navbar-collapse" + (open ? " show" : "")}
        >
          <div className="navbar-nav gap-1 me-auto mt-3 mt-xl-0">
            {links.map(([path, label]) => (
              <NavLink
                key={path}
                to={path}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  "nav-link px-3 rounded-3 " +
                  (isActive
                    ? "bg-white text-primary fw-semibold"
                    : "text-white")
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="d-flex gap-3 align-items-center mt-3 mt-xl-0">
            {live ? (
              <span className="text-white">
                {icon("person-circle")} {controller.role}
              </span>
            ) : (
              <label className="d-flex gap-2 align-items-center text-white small">
                Demo
                <select
                  className="form-select form-select-sm w-auto"
                  aria-label="Demo role"
                  value={controller.role}
                  onChange={changeRole}
                >
                  <option>Customer</option>
                  <option>Planner</option>
                </select>
              </label>
            )}
            <button className="btn btn-sm btn-outline-light" onClick={logout}>
              {icon("box-arrow-right")} Sign out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
