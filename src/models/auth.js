export function validateAuth(
  { email = "", password = "", confirmPassword = "" },
  signup,
) {
  const errors = {};
  const address = email.trim();
  if (!address) errors.email = "Enter your email address.";
  else if (
    address.length > 254 ||
    !/^([^\s@.]+\.)*[^\s@.]+@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(
      address,
    )
  )
    errors.email = "Enter a valid email address, such as alex@example.com.";
  if (!password.trim()) errors.password = "Enter your password.";
  else if (password.length < 8) errors.password = "Use at least 8 characters.";
  else if (signup && (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)))
    errors.password = "Include at least one letter and one number.";
  if (signup && (!confirmPassword || password !== confirmPassword))
    errors.confirmPassword = confirmPassword
      ? "Passwords do not match."
      : "Confirm your password.";
  return errors;
}
