import { BudgetOverview } from "../budget/Budget";
import { ExpenseList } from "../budget/ExpenseList";
export function Dashboard({ controller }) {
  return (
    <>
      <BudgetOverview controller={controller} />
      <ExpenseList controller={controller} summary />
    </>
  );
}
