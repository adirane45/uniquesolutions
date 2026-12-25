"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { SERVICE_OPTIONS, SITE } from "@/data/site";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  service: SERVICE_OPTIONS[0],
  message: "",
};

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const digitsOnly = values.phone.replace(/\D/g, "");
  if (!values.phone.trim() || digitsOnly.length < 8 || digitsOnly.length > 15) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.service) {
    errors.service = "Please select a service.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please share at least a brief message (10+ characters).";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedInfo, setSubmittedInfo] = useState<{
    recipient: string;
    mailtoHref: string;
  } | null>(null);

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedInfo) {
      setSubmittedInfo(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedInfo(null);
      return;
    }

    const isInternship = values.service === "Internships";
    const recipient = isInternship ? SITE.hrEmail : SITE.supportEmail;
    const subject = `${isInternship ? "Internship Inquiry" : "Service Inquiry"}: ${values.service} - ${values.fullName.trim()}`;
    const bodyLines = [
      `Name: ${values.fullName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Service Needed: ${values.service}`,
      "",
      "Message:",
      values.message.trim(),
    ];

    const mailtoHref = `mailto:${recipient}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    /*
     * To switch from mailto: to a hosted form backend later:
     * Replace the mailto redirect below with a fetch POST request to Formspree or Web3Forms,
     * e.g. fetch("https://formspree.io/f/YOUR_FORM_ID", {
     *   method: "POST",
     *   headers: { "Content-Type": "application/json", Accept: "application/json" },
     *   body: JSON.stringify({ ...values, recipient }),
     * })
     */
    setErrors({});
    setSubmittedInfo({ recipient, mailtoHref });
    window.location.href = mailtoHref;
  }

  const targetEmail =
    values.service === "Internships" ? SITE.hrEmail : SITE.supportEmail;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-900">
          Send an Inquiry
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Your message will be routed directly to{" "}
          <span className="font-medium text-slate-800">{targetEmail}</span> via
          your email app.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-slate-800"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="Your full name"
            className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 ${
              errors.fullName
                ? "border-red-500 focus:border-red-500"
                : "border-slate-300 focus:border-brand"
            }`}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-800"
            >
              Email <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@example.com"
              className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 ${
                errors.email
                  ? "border-red-500 focus:border-red-500"
                  : "border-slate-300 focus:border-brand"
              }`}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-slate-800"
            >
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+91 98765 43210"
              className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 ${
                errors.phone
                  ? "border-red-500 focus:border-red-500"
                  : "border-slate-300 focus:border-brand"
              }`}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-sm font-medium text-slate-800"
          >
            Service Needed <span className="text-red-600">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={(e) => updateField("service", e.target.value)}
            className="mt-1.5 block w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-slate-800"
          >
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Briefly describe your requirement, issue, or internship interest..."
            className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 ${
              errors.message
                ? "border-red-500 focus:border-red-500"
                : "border-slate-300 focus:border-brand"
            }`}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Compose Email Inquiry
      </button>

      {submittedInfo && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-md border border-blue-200 bg-blue-50 p-3.5 text-sm text-slate-800"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-navy"
            aria-hidden="true"
          />
          <p>
            Your email draft to{" "}
            <span className="font-medium">{submittedInfo.recipient}</span> is
            ready. If your email client did not open automatically,{" "}
            <a
              href={submittedInfo.mailtoHref}
              className="font-medium text-brand underline underline-offset-2 hover:text-brand-hover"
            >
              click here to open it
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}
