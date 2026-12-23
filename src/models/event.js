export const money = (n) => "₹" + Number(n).toLocaleString("en-IN");
export function today(days = 0) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
export const categories = [
  "Venue",
  "Catering",
  "Decor",
  "Photography",
  "Music",
  "Other",
];
export const blank = { expenses: [], guests: [], vendors: [], planner: "" };
export function normalize(e) {
  return {
    ...blank,
    ...e,
    id: String(e.id ?? e._id),
    date: e.date.slice(0, 10),
    guests: (e.guests || []).map((g) =>
      typeof g === "string" ? { email: g, status: "Pending" } : g,
    ),
  };
}
export const total = (rows) => rows.reduce((n, x) => n + Number(x.amount), 0);
