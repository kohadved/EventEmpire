import { http } from "./http";
export const updateVendors = (id, data) =>
  http.put("/events/" + id + "/vendors", data);
