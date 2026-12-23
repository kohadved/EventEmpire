import { money, categories, total } from "../../models/event";
import { Ring, Legend } from "./Ring";

export function BudgetCharts({ expenses, spent, left, pct }) {
  const summary = [
    ["Spent", spent, "primary"],
    ["Remaining", Math.max(left, 0), "success"],
  ];
  const amounts = categories.map((category) =>
    total(expenses.filter((item) => item.category === category)),
  );
  // Scale the longest bar to the largest expense category, even for an empty budget.
  const highest = Math.max(1, ...amounts);
  return (
    <div className="row g-3 mb-3">
      <div className="col-lg-6">
        <section className="card border-0 rounded-3 shadow-sm h-100 p-3 p-md-4">
          <h2 className="h5 fw-semibold mb-3">Budget overview</h2>
          <div className="d-flex flex-column flex-sm-row align-items-sm-center text-center gap-4 my-auto">
            <Ring rows={summary} center={pct.toFixed(1) + "%"} label="Spent" />
            <Legend rows={summary} format={money} />
          </div>
        </section>
      </div>
      <div className="col-lg-6">
        <section className="card border-0 rounded-3 shadow-sm h-100 p-3 p-md-4">
          <h2 className="h5 fw-semibold mb-3">Spending by category</h2>
          {categories.map((category, index) => (
            <div
              key={category}
              className="row align-items-center small py-1 gy-0"
            >
              <span className="col-4">{category}</span>
              <div className="col-4">
                <svg
                  width="100%"
                  height="10"
                  aria-hidden="true"
                  className="bg-body-secondary rounded"
                >
                  <rect
                    width={(amounts[index] / highest) * 100 + "%"}
                    height="10"
                    className="text-primary"
                    fill="currentColor"
                    rx="4"
                  />
                </svg>
              </div>
              <strong className="col-4 text-end">
                {money(amounts[index])}
              </strong>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
