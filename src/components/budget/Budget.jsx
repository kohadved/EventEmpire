import { budgetSummary } from "../../controllers/budgetController";
import { money } from "../../models/event";
import { icon } from "../shared/Icon";
import { BudgetCharts } from "../charts/BudgetCharts";
import { ExpenseList } from "./ExpenseList";
export function BudgetOverview({ controller }) {
  const { budget, expenses } = controller.event;
  const { spent, left, pct } = budgetSummary(controller.event);
  return (
    <>
      {pct >= 85 && (
        <div role="alert" className="alert alert-warning">
          {left < 0
            ? "Over budget by " + money(-left)
            : "You have used " + pct.toFixed(1) + "% of your budget."}
        </div>
      )}
      <div className="row g-3 mb-3">
        {[
          ["wallet2", "Total budget", budget, "primary"],
          ["credit-card", "Total spent", spent, "primary"],
          [
            "piggy-bank",
            left < 0 ? "Over budget" : "Remaining",
            Math.abs(left),
            left < 0 ? "danger" : "success",
          ],
        ].map(([ic, title, n, color]) => (
          <div className="col-md-4" key={title}>
            <section className="card border-0 h-100 rounded-3 flex-row align-items-center p-3 gap-3 shadow-sm">
              <span
                className={
                  "rounded-circle px-3 py-2 fs-4 bg-" +
                  color +
                  "-subtle text-" +
                  color
                }
              >
                {icon(ic)}
              </span>
              <div>
                <small className="text-secondary">{title}</small>
                <strong className="d-block fs-4">{money(n)}</strong>
              </div>
            </section>
          </div>
        ))}
      </div>

      <BudgetCharts {...{ expenses, spent, left, pct }} />
    </>
  );
}

export function Budget({ controller }) {
  return (
    <>
      <BudgetOverview controller={controller} />
      <ExpenseList controller={controller} />
    </>
  );
}
