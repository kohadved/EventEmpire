import { today } from "../../models/event";
export function EventForm({ field, edit, event }) {
  return (
    <>
      {field("name", "Event name")}
      <label className="w-100 mb-3">
        Event type
        <select
          name="type"
          defaultValue={edit ? event.type : "Wedding"}
          className="form-select"
        >
          {["Wedding", "Party", "Corporate", "Other"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      {field("date", "Event date", "date", { min: today() })}
      {field("time", "Start time", "time")}
      {field("location", "Location")}
      {field("budget", "Budget (₹)", "number", { min: 1 })}
    </>
  );
}
