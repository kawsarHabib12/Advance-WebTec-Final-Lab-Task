"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import FormField, {
  baseInputClass,
  getInputBorderClass,
} from "./components/FormField";
import PassCard, { PassData } from "./components/PassCard";
import StrengthMeter from "./components/StrengthMeter";
import {
  FEE_PER_MONTH,
  FieldName,
  PICKUP_SLOTS,
  ROUTES,
  TouchedFields,
  TransportFormValues,
  validate,
} from "./validate";

const STORAGE_KEY = "aiub-transport-pass";

const initialValues: TransportFormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  pickupSlot: "",
  months: "1",
  password: "",
  confirmPassword: "",
  terms: false,
};

const ALL_FIELDS: FieldName[] = [
  "fullName",
  "studentId",
  "email",
  "mobile",
  "route",
  "pickupSlot",
  "months",
  "password",
  "confirmPassword",
  "terms",
];

function EyeIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function TransportPage() {
  const [values, setValues] = useState<TransportFormValues>(initialValues);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [submittedPass, setSubmittedPass] = useState<PassData | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PassData;
        if (parsed && parsed.studentId && parsed.fullName) {
          queueMicrotask(() => setSubmittedPass(parsed));
        }
      }
    } catch {
      // Ignore invalid localStorage data
    }
  }, []);

  const errors = validate(values);
  const errorCount = Object.keys(errors).length;
  const isFormValid = errorCount === 0;

  function handleChange(field: FieldName, value: string | boolean) {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleBlur(field: FieldName) {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const allTouched: TouchedFields = {};
    for (const field of ALL_FIELDS) {
      allTouched[field] = true;
    }
    setTouched(allTouched);

    const currentErrors = validate(values);
    if (Object.keys(currentErrors).length > 0) {
      return;
    }

    const passData: PassData = {
      fullName: values.fullName.trim(),
      studentId: values.studentId.trim(),
      email: values.email.trim(),
      mobile: values.mobile.trim(),
      route: values.route,
      pickupSlot: values.pickupSlot,
      months: Number(values.months),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(passData));
    } catch {
      // Ignore storage errors
    }

    setSubmittedPass(passData);
  }

  function handleReset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setValues(initialValues);
    setTouched({});
    setShowPassword(false);
    setShowConfirmPassword(false);
    setSubmittedPass(null);
  }

  const parsedMonths = Number(values.months);
  const estimatedTotal =
    Number.isInteger(parsedMonths) && parsedMonths >= 1 && parsedMonths <= 6
      ? parsedMonths * FEE_PER_MONTH
      : FEE_PER_MONTH;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-4 sm:p-8">
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />

      {submittedPass ? (
        <PassCard data={submittedPass} onReset={handleReset} />
      ) : (
        <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-slate-50 shadow-2xl ring-1 ring-white/20">
          {/* Gradient Header Banner */}
          <div className="bg-gradient-to-r from-indigo-700 via-violet-700 to-sky-600 px-6 py-6 text-white sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white/95 backdrop-blur-sm transition hover:bg-white/25"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Portal Home</span>
              </Link>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                Est. Total: {estimatedTotal.toLocaleString()} Tk
              </span>
            </div>
            <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              AIUB Transport Pass Application
            </h1>
            <p className="mt-1 text-sm text-indigo-100">
              Complete the sections below to generate your monthly campus bus
              pass ({FEE_PER_MONTH.toLocaleString()} Tk/month).
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6 p-6 sm:p-8">
            {/* Section 1: Student Details */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  1
                </span>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Student Information
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                id="fullName"
                label="Full Name"
                error={errors.fullName}
                touched={touched.fullName}
              >
                <input
                  id="fullName"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  onBlur={() => handleBlur("fullName")}
                  placeholder="e.g. Kawsar Ahmed"
                  className={[
                    baseInputClass,
                    getInputBorderClass(touched.fullName, errors.fullName),
                  ].join(" ")}
                />
              </FormField>

              <FormField
                id="studentId"
                label="Student ID"
                error={errors.studentId}
                touched={touched.studentId}
              >
                <input
                  id="studentId"
                  type="text"
                  value={values.studentId}
                  onChange={(e) => handleChange("studentId", e.target.value)}
                  onBlur={() => handleBlur("studentId")}
                  placeholder="e.g. 22-5007-1"
                  className={[
                    baseInputClass,
                    getInputBorderClass(touched.studentId, errors.studentId),
                  ].join(" ")}
                />
              </FormField>

              <FormField
                id="email"
                label="AIUB Email"
                error={errors.email}
                touched={touched.email}
              >
                <input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  placeholder="e.g. 22-5007-1@student.aiub.edu"
                  className={[
                    baseInputClass,
                    getInputBorderClass(touched.email, errors.email),
                  ].join(" ")}
                />
              </FormField>

              <FormField
                id="mobile"
                label="Mobile"
                error={errors.mobile}
                touched={touched.mobile}
              >
                <input
                  id="mobile"
                  type="tel"
                  value={values.mobile}
                  onChange={(e) => handleChange("mobile", e.target.value)}
                  onBlur={() => handleBlur("mobile")}
                  placeholder="e.g. 01812345678"
                  className={[
                    baseInputClass,
                    getInputBorderClass(touched.mobile, errors.mobile),
                  ].join(" ")}
                />
              </FormField>
              </div>
            </section>

            {/* Section 2: Route & Schedule */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  2
                </span>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Route &amp; Schedule
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

              <FormField
                id="route"
                label="Route"
                error={errors.route}
                touched={touched.route}
              >
                <select
                  id="route"
                  value={values.route}
                  onChange={(e) => handleChange("route", e.target.value)}
                  onBlur={() => handleBlur("route")}
                  className={[
                    baseInputClass,
                    getInputBorderClass(touched.route, errors.route),
                  ].join(" ")}
                >
                  <option value="">Select your bus route</option>
                  {ROUTES.map((route) => (
                    <option key={route} value={route}>
                      {route}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                id="months"
                label="Months (1 to 6)"
                error={errors.months}
                touched={touched.months}
              >
                <input
                  id="months"
                  type="number"
                  min={1}
                  max={6}
                  step={1}
                  value={values.months}
                  onChange={(e) => handleChange("months", e.target.value)}
                  onBlur={() => handleBlur("months")}
                  className={[
                    baseInputClass,
                    getInputBorderClass(touched.months, errors.months),
                  ].join(" ")}
                />
              </FormField>

              <div className="md:col-span-2">
                <FormField
                  id="pickupSlot"
                  label="Pickup Slot"
                  error={errors.pickupSlot}
                  touched={touched.pickupSlot}
                >
                  <div
                    id="pickupSlot"
                    className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-3"
                    onBlur={() => handleBlur("pickupSlot")}
                  >
                    {PICKUP_SLOTS.map((slot) => {
                      const isSelected = values.pickupSlot === slot;
                      return (
                        <label
                          key={slot}
                          className={[
                            "flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3.5 py-3 text-sm font-semibold transition-all duration-150",
                            isSelected
                              ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-600/25"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50",
                          ].join(" ")}
                        >
                          <input
                            type="radio"
                            name="pickupSlot"
                            value={slot}
                            checked={isSelected}
                            onChange={(e) => {
                              handleChange("pickupSlot", e.target.value);
                              handleBlur("pickupSlot");
                            }}
                            className="sr-only"
                          />
                          <span>{slot}</span>
                        </label>
                      );
                    })}
                  </div>
                </FormField>
              </div>
              </div>
            </section>

            {/* Section 3: Security & Confirmation */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  3
                </span>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Security &amp; Confirmation
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

              <FormField
                id="password"
                label="Password"
                error={errors.password}
                touched={touched.password}
              >
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={values.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    onBlur={() => handleBlur("password")}
                    placeholder="Min 8 chars, 1 uppercase, 1 number"
                    className={[
                      baseInputClass,
                      "pr-10",
                      getInputBorderClass(touched.password, errors.password),
                    ].join(" ")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute inset-y-0 right-2 flex cursor-pointer items-center text-gray-500 hover:text-gray-700"
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
                <StrengthMeter password={values.password} />
              </FormField>

              <FormField
                id="confirmPassword"
                label="Confirm Password"
                error={errors.confirmPassword}
                touched={touched.confirmPassword}
              >
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={values.confirmPassword}
                    onChange={(e) =>
                      handleChange("confirmPassword", e.target.value)
                    }
                    onBlur={() => handleBlur("confirmPassword")}
                    placeholder="Confirm your password"
                    className={[
                      baseInputClass,
                      "pr-10",
                      getInputBorderClass(
                        touched.confirmPassword,
                        errors.confirmPassword
                      ),
                    ].join(" ")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="absolute inset-y-0 right-2 flex cursor-pointer items-center text-gray-500 hover:text-gray-700"
                  >
                    <EyeIcon open={showConfirmPassword} />
                  </button>
                </div>
              </FormField>

              <div className="md:col-span-2">
                <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-sm text-slate-700 transition hover:bg-slate-100">
                  <input
                    id="terms"
                    type="checkbox"
                    checked={values.terms}
                    onChange={(e) => {
                      handleChange("terms", e.target.checked);
                      handleBlur("terms");
                    }}
                    onBlur={() => handleBlur("terms")}
                    className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
                  />
                  <span>I accept the AIUB transport rules and guidelines</span>
                </label>
                {touched.terms && errors.terms && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                    {errors.terms}
                  </p>
                )}
              </div>

              <div className="mt-2 md:col-span-2">
                {errorCount > 0 && (
                  <p className="mb-3 rounded-lg bg-amber-50 px-3 py-1.5 text-center text-xs font-semibold text-amber-700 ring-1 ring-amber-200/70">
                    {errorCount} fields need attention
                  </p>
                )}
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={
                    isFormValid
                      ? "w-full cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xl"
                      : "w-full cursor-not-allowed rounded-xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-400"
                  }
                >
                  Apply for Transport Pass
                </button>
              </div>
              </div>
            </section>
          </form>
        </div>
      )}
    </main>
  );
}
