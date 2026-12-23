import { readSession, watchExpiry, startSession } from "../services/session";
import { validateInvitations } from "./guestController";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { sample } from "../models/demo";
import { normalize, blank, today } from "../models/event";
import { live } from "../services/http";
import * as eventsApi from "../services/eventService";
import * as guestsApi from "../services/guestService";
import { updateExpenses } from "../services/budgetService";
import { assignPlanner } from "../services/plannerService";
import { updateVendors } from "../services/vendorService";
import { makeAuthController } from "./authController";

// Each action below updates one existing event. Creation has its own endpoint.
const mutations = {
  edit: eventsApi.updateEvent,
  delete: eventsApi.deleteEvent,
  invite: guestsApi.inviteGuests,
  reminders: guestsApi.sendReminders,
  guests: guestsApi.updateGuests,
  expenses: updateExpenses,
  planner: assignPlanner,
  vendors: updateVendors,
};
export default function useEventController() {
  const navigate = useNavigate();
  const [events, setEvents] = useState(() =>
    live
      ? []
      : (JSON.parse(localStorage.getItem("empire-demo") || "null") ?? sample),
  );
  const [id, select] = useState("");
  const [role, switchRole] = useState(() => readSession()?.role);
  const [modal, setModal] = useState(""),
    [error, setError] = useState(""),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    if (role) return watchExpiry();
  }, [role]);
  const planner = role === "Planner";
  // In live mode the backend returns only events this account can access.
  const list = planner && !live ? events.filter((e) => e.planner) : events;
  const event = list.find((e) => e.id === id) || list[0];
  async function loadEvents() {
    const result = await eventsApi.getEvents();
    const rows = await Promise.all(
      (result.events || result).map(async (e) => {
        const guests = await guestsApi.getGuests(e.id ?? e._id);
        return normalize({ ...e, guests: guests.guests });
      }),
    );
    setEvents(rows);
  }
  useEffect(() => {
    if (live && role) loadEvents().catch((e) => setError(e.message));
  }, [role]);
  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(""), 3500);
      return () => clearTimeout(t);
    }
  }, [message]);
  function show(modalName) {
    setError("");
    setModal(modalName);
  }
  // Close the form only after success so a failed request keeps the user input.
  async function run(task) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await task();
      setModal("");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const auth = makeAuthController(run, setMessage, switchRole, navigate);
  async function saveToServer(action, data) {
    if (action === "create") {
      const result = await eventsApi.createEvent(data);
      select(String(result.event?.id ?? result.event?._id ?? result.id));
    } else {
      await mutations[action](event.id, data);
    }
    // Refresh after a write so both the guest list and event details match the server.
    await loadEvents();
  }

  function saveDemo(action, data) {
    let updatedEvents;
    if (action === "create") {
      const newEvent = { ...blank, ...data, id: crypto.randomUUID() };
      updatedEvents = [newEvent, ...events];
      select(newEvent.id);
    } else if (action === "delete") {
      updatedEvents = events.filter((item) => item.id !== event.id);
    } else {
      // Invitations contain email strings. The guest list also needs an RSVP status.
      let changes = data;
      if (action === "invite") {
        const invited = data.guests.map((email) => ({
          email,
          status: "Pending",
        }));
        changes = { guests: [...event.guests, ...invited] };
      }
      updatedEvents = events.map((item) =>
        item.id === event.id ? { ...item, ...changes } : item,
      );
    }
    localStorage.setItem("empire-demo", JSON.stringify(updatedEvents));
    setEvents(updatedEvents);
  }

  function save(action, data = {}, successMessage = "Changes saved.") {
    return run(async () => {
      // Use the same validation in the demo and when connected to the API.
      if (action === "edit" || action === "create") {
        if (!data.name.trim() || !data.location.trim() || data.date < today())
          throw Error("Provide a name, location and a date from today onward.");
      }
      if (action === "invite")
        data = { ...data, guests: validateInvitations(event, data) };
      if (live) await saveToServer(action, data);
      else saveDemo(action, data);
      if (action === "create" || action === "delete") navigate("/");
      setMessage(successMessage);
    });
  }
  return {
    list,
    event,
    select,
    role,
    planner,
    switchRole: (role) => {
      if (!live) switchRole(startSession({ role }));
    },
    modal,
    show,
    error,
    message,
    busy,
    save,
    auth,
  };
}
