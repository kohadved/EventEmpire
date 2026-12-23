export function InviteForm({ field, event }) {
  return (
    <>
      {field("guests", "Email addresses, separated by commas", "email", {
        multiple: true,
      })}
      <label className="w-100 mb-3">
        Invitation
        <textarea
          name="message"
          rows={4}
          required
          className="form-control"
          defaultValue={
            "Please join us for " +
            event.name +
            " on " +
            event.date +
            " at " +
            event.time +
            ", " +
            event.location +
            ". Please reply to confirm."
          }
        />
      </label>
    </>
  );
}
