import { Link } from "react-router-dom";
import { icon } from "../shared/Icon";
import { money } from "../../models/event";

export function ExpenseList({ controller, summary = false }) {
  const { expenses } = controller.event;
  const canEdit = controller.planner && !summary;
  const rows = summary ? expenses.slice(-3).reverse() : [...expenses].reverse();
  function remove(expense) {
    if (confirm("Remove " + expense.name + "?")) {
      controller.save("expenses", {
        expenses: expenses.filter((item) => item !== expense),
      });
    }
  }
  return (
    <section className="card border-0 shadow-sm rounded-3 p-3 p-md-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h5 fw-semibold mb-0">
          {summary ? "Recent expenses" : "Expenses"}
        </h2>
        {summary && (
          <Link className="text-decoration-none small fw-semibold" to="/budget">
            View all {icon("arrow-right")}
          </Link>
        )}
        {canEdit && (
          <button
            className="btn btn-primary btn-sm"
            onClick={() => controller.show("Add expense")}
          >
            Add expense
          </button>
        )}
      </div>
      {!rows.length ? (
        <p className="text-secondary mb-0">No expenses recorded.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light small">
              <tr>
                <th>Expense</th>
                <th className="d-none d-md-table-cell">Category</th>
                <th className="d-none d-md-table-cell">Date</th>
                <th className="text-end">Amount</th>
                {canEdit && (
                  <th>
                    <span className="visually-hidden">Actions</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((expense, index) => (
                <tr key={index}>
                  <td className="py-3">
                    {expense.name}
                    <small className="d-block d-md-none text-secondary">
                      {expense.category} &middot; {expense.date}
                    </small>
                  </td>
                  <td className="d-none d-md-table-cell">
                    <span className="badge bg-light text-secondary border fw-medium">
                      {expense.category}
                    </span>
                  </td>
                  <td className="d-none d-md-table-cell text-secondary">
                    {expense.date}
                  </td>
                  <td className="fw-semibold text-end">
                    {money(expense.amount)}
                  </td>
                  {canEdit && (
                    <td className="text-end">
                      <button
                        className="btn btn-outline-danger btn-sm"
                        aria-label={"Remove " + expense.name}
                        onClick={() => remove(expense)}
                      >
                        {icon("trash")}
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
