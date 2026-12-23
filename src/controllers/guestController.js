export function validateInvitations(event, data) {
  const emails = [...new Set(data.guests.map((s) => s.trim().toLowerCase()))];
  if (
    emails.some(
      (s) =>
        !/^\S+@[^\s@]+\.[^\s@]+$/.test(s) ||
        event.guests.some((g) => g.email.toLowerCase() === s),
    )
  )
    throw Error(
      "Use valid email addresses that are not already on the guest list.",
    );
  return emails;
}
