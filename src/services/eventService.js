import { http } from "./http";
export const getEvents = () => http.get("/events");
export const createEvent = (data) => http.post("/events", data);
export const updateEvent = (id, data) => http.put("/events/" + id, data);
export const patchEvent = (id, changes) => http.patch("/events/" + id, changes);
export const deleteEvent = (id) => http.delete("/events/" + id);
