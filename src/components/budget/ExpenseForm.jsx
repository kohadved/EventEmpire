import { categories } from "../../models/event";
export function ExpenseForm({ field }) {
  return (
    <>
      {field("name", "Expense name", "text", { pattern: ".*\\S.*" })}
      <label className="w-100 mb-3">
        Category
        <select className="form-select" name="category">
          {categories.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      {field("amount", "Amount (₹)", "number", { min: 1 })}
    </>
  );
}
