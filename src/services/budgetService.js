import { http } from "./http";
export const updateExpenses = (id, data) =>
  http.put("/events/" + id + "/expenses", data);
