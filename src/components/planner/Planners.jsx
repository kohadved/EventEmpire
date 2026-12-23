import { useState } from "react";
import { planners } from "../../models/catalog";
import { money } from "../../models/event";
import { icon } from "../shared/Icon";

export function Planners({ controller }) {
  const { budget, planner } = controller.event;
  const [query, setQuery] = useState("");
  const [withinBudget, setWithinBudget] = useState(true);

  function fitsBudget(min, max) {
    return budget >= min && budget <= max;
  }

  // Keep the assigned group visible if the customer later changes the budget.
  const matches = planners.filter(([name, min, max]) => {
    const matchesSearch = name
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    return (
      matchesSearch &&
      (!withinBudget || fitsBudget(min, max) || name === planner)
    );
  });

  return (
    <>
      <div className="card border-0 shadow-sm p-3 mb-3">
        <div className="row g-3 align-items-center">
          <div className="col-md">
            <input
              className="form-control"
              aria-label="Search planners"
              placeholder="Search by planner name"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="col-md-auto">
            <label>
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={withinBudget}
                onChange={(event) => setWithinBudget(event.target.checked)}
              />
              Within budget ({money(budget)})
            </label>
          </div>
        </div>
      </div>
      {!matches.length && (
        <p className="text-secondary">No planners match these filters.</p>
      )}
      <div className="row row-cols-1 row-cols-md-2 g-3">
        {matches.map(([name, min, max, rating, count, review]) => {
          const selected = planner === name;
          const eligible = fitsBudget(min, max);
          return (
            <div className="col" key={name}>
              <section
                className={
                  "card h-100 p-3 p-md-4 shadow-sm " +
                  (selected ? "border-primary" : "border-0")
                }
              >
                <div className="d-flex justify-content-between align-items-center gap-2 mb-2">
                  <h2 className="h5 fw-semibold mb-0">{name}</h2>
                  {selected && (
                    <span className="badge bg-primary-subtle text-primary-emphasis">
                      Selected
                    </span>
                  )}
                </div>
                <p className="small text-secondary mb-3">
                  <span className="text-warning">{icon("star-fill")}</span>{" "}
                  {rating} / 5 &middot; {count} events organised
                </p>
                <blockquote className="text-secondary">
                  <q>{review}</q>
                </blockquote>
                <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center gap-2 flex-wrap">
                  <span className="fw-semibold">
                    {money(min)} &ndash; {money(max)}
                  </span>
                  <button
                    className={
                      selected
                        ? "btn btn-outline-secondary btn-sm"
                        : "btn btn-primary btn-sm"
                    }
                    disabled={controller.busy || (!selected && !eligible)}
                    onClick={() =>
                      controller.save("planner", {
                        planner: selected ? "" : name,
                      })
                    }
                  >
                    {selected
                      ? "Unassign planner"
                      : eligible
                        ? "Choose planner"
                        : "Outside budget"}
                  </button>
                </div>
              </section>
            </div>
          );
        })}
      </div>
    </>
  );
}
