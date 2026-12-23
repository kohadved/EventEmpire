import { http } from "./http";
export const assignPlanner = (id, data) =>
  http.put("/events/" + id + "/planner", data);
