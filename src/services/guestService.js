import { http } from "./http";
export const getGuests = (id) => http.get("/events/" + id + "/guests");
export const inviteGuests = (id, data) =>
  http.post("/events/" + id + "/invite", data);
export const sendReminders = (id, data) =>
  http.post("/events/" + id + "/reminders", data);
export const updateGuests = (id, data) =>
  http.put("/events/" + id + "/guests", data);
