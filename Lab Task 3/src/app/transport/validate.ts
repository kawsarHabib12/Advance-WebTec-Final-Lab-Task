export interface TransportFormValues {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  pickupSlot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export type FieldName = keyof TransportFormValues;

export type FormErrors = Partial<Record<FieldName, string>>;

export type TouchedFields = Partial<Record<FieldName, boolean>>;

export type PasswordStrength = "weak" | "medium" | "strong";

export const ROUTES = [
  "Uttara",
  "Mirpur",
  "Dhanmondi",
  "Banasree",
  "Mohammadpur",
] as const;

export const PICKUP_SLOTS = ["7:00 AM", "8:30 AM", "10:00 AM"] as const;

export const FEE_PER_MONTH = 1500;

export function getPasswordStrength(password: string): PasswordStrength {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;

  if (score === 3) return "strong";
  if (score === 2) return "medium";
  return "weak";
}

export function validate(values: TransportFormValues): FormErrors {
  const errors: FormErrors = {};

  const trimmedName = values.fullName.trim();
  if (trimmedName.length < 3 || !/^[A-Za-z\s]+$/.test(trimmedName)) {
    errors.fullName = "Enter your full name (letters only)";
  }

  if (!/^\d{2}-\d{4,5}-\d$/.test(values.studentId.trim())) {
    errors.studentId = "ID must look like 22-5007-1";
  }

  if (!/^[^\s@]+@student\.aiub\.edu$/i.test(values.email.trim())) {
    errors.email = "Use your AIUB student email";
  }

  if (!/^01[3-9]\d{8}$/.test(values.mobile.trim())) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  if (!ROUTES.includes(values.route as (typeof ROUTES)[number])) {
    errors.route = "Select a route";
  }

  if (!PICKUP_SLOTS.includes(values.pickupSlot as (typeof PICKUP_SLOTS)[number])) {
    errors.pickupSlot = "Choose a pickup slot";
  }

  const monthsNumber = Number(values.months);
  if (
    values.months.trim() === "" ||
    !Number.isInteger(monthsNumber) ||
    monthsNumber < 1 ||
    monthsNumber > 6
  ) {
    errors.months = "Months must be 1 to 6";
  }

  if (getPasswordStrength(values.password) !== "strong") {
    errors.password = "Weak password";
  }

  if (
    values.confirmPassword === "" ||
    values.confirmPassword !== values.password
  ) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}
