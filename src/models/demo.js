import { vendors, planners } from "./catalog";
import { today, blank } from "./event";
export const sample = [
  {
    ...blank,
    id: "1",
    name: "Aarav & Meera’s Wedding",
    type: "Wedding",
    date: today(62),
    time: "18:00",
    location: "The Grand, Mumbai",
    budget: 500000,
    planner: planners[0][0],
    expenses: vendors.slice(0, 5).map(([name, category, , amount], i) => ({
      name,
      category,
      amount,
      date: today(-12 + i * 3),
    })),
    guests: Array.from({ length: 24 }, (_, i) => ({
      email:
        ["anaya", "rohan", "priya", "ishan", "sara", "kabir"][i % 6] +
        (i + 1) +
        "@example.com",
      status: i % 8 < 5 ? "Accepted" : i % 8 < 7 ? "Pending" : "Declined",
    })),
    vendors: [{ name: "Amber Hall", status: "Booked" }],
  },
  {
    ...blank,
    id: "2",
    name: "Team Retreat",
    date: today(91),
    time: "10:00",
    location: "Pune",
    budget: 150000,
    type: "Corporate",
  },
];
