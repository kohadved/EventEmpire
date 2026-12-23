import { total } from "../models/event";
export function budgetSummary({ expenses, budget }) {
  const spent = total(expenses),
    left = budget - spent,
    pct = budget > 0 ? (spent / budget) * 100 : spent ? 100 : 0;

  return { spent, left, pct };
}
