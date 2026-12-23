import { live } from "../../services/http";
import { today } from "../../models/event";
import { ExpenseForm } from "../budget/ExpenseForm";
import { InviteForm } from "../guests/InviteForm";
import { EventForm } from "../events/EventForm";
export function Editor({ controller }) {
  const dialogTitle = controller.modal,
    event = controller.event,
    edit = dialogTitle === "Edit event",
    deleting = dialogTitle === "Delete event",
    invite = dialogTitle === "Invite guests",
    expense = dialogTitle === "Add expense";
  function submit(formEvent) {
    formEvent.preventDefault();
    const data = Object.fromEntries(new FormData(formEvent.currentTarget));
    if (deleting) return controller.save("delete", {}, "Event deleted.");
    if (invite)
      return controller.save(
        "invite",
        { guests: data.guests.split(","), message: data.message },
        live
          ? "Invitations requested."
          : "Guests added. Demo mode does not send email.",
      );
    if (expense)
      return controller.save(
        "expenses",
        {
          expenses: [
            ...event.expenses,
            {
              ...data,
              name: data.name.trim(),
              amount: +data.amount,
              date: today(),
            },
          ],
        },
        "Expense recorded.",
      );
    controller.save(
      edit ? "edit" : "create",
      { ...data, budget: +data.budget },
      edit ? "Event updated." : "Event created.",
    );
  }
  function field(key, label, type = "text", props = {}) {
    return (
      <label className="mb-3 d-block">
        {label}
        <input
          className="form-control"
          required
          type={type}
          name={key}
          defaultValue={edit ? event[key] : ""}
          {...props}
        />
      </label>
    );
  }
  return (
    <dialog
      aria-labelledby="dialog-title"
      className="border-0 rounded shadow p-4 col-11 col-md-7 col-lg-5 col-xl-4"
      ref={(d) => {
        if (d && !d.open) d.showModal();
      }}
      onCancel={() => controller.show("")}
    >
      <form onSubmit={submit}>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h2 id="dialog-title" className="h5 fw-semibold mb-0">
            {dialogTitle}
          </h2>
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={() => controller.show("")}
          />
        </div>
        {deleting ? (
          <p>Delete {event.name} and all its records?</p>
        ) : invite ? (
          <InviteForm field={field} event={event} />
        ) : expense ? (
          <ExpenseForm field={field} />
        ) : (
          <EventForm {...{ field, edit, event }} />
        )}
        {controller.error && (
          <p role="alert" className="text-danger">
            {controller.error}
          </p>
        )}
        <div className="d-flex justify-content-end gap-2 border-top pt-3">
          <button
            type="button"
            className="btn btn-light"
            onClick={() => controller.show("")}
          >
            Cancel
          </button>
          <button
            disabled={controller.busy}
            className={"btn " + (deleting ? "btn-danger" : "btn-primary")}
          >
            {edit ? "Save changes" : dialogTitle}
          </button>
        </div>
      </form>
    </dialog>
  );
}
