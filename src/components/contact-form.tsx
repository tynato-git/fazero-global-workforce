
import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";

import { validateEnquiry } from "../lib/contact";

type FormNotice =
  | { kind: "error"; field: "name" | "email" | "message"; message: string }
  | { kind: "success"; message: string }
  | null;

const SILENTFORMS_URL = "https://silentforms.com/api/submit";

const SILENTFORMS_ACCESS_KEY =
  "2a11a5e14be9a930cc398d8e15aa1bd55042ac8f82cb550b8d9a41f1a180f51f";

export function ContactForm() {
  const [notice, setNotice] = useState<FormNotice>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const formData = new FormData(form);

    const enquiry = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const result = validateEnquiry(enquiry);

    if (!result.valid) {
      event.preventDefault();
      setNotice({
        kind: "error",
        field: result.field,
        message: result.message,
      });
      return;
    }

    // If the honeypot is filled, let SilentForms handle spam filtering.
    setIsSubmitting(true);
    setNotice(null);

    
  }

  const fieldHasError = (
    field: "name" | "email" | "message"
  ) => notice?.kind === "error" && notice.field === field;

  return (
    <form
      className="contact-form"
      action={SILENTFORMS_URL}
      method="POST"
      onSubmit={handleSubmit}
    >
      <input
        type="hidden"
        name="accessKey"
        value={SILENTFORMS_ACCESS_KEY}
      />

      <input
        type="hidden"
        name="subject"
        value="Website enquiry — Fazero International"
      />

      <input
        type="hidden"
        name="formName"
        value="EOR FAZERO"
      />

      <div className="form-field">
        <label htmlFor="contact-name">
          Your name <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Name"
          required
          aria-invalid={fieldHasError("name")}
        />
      </div>

      <div className="form-field">
        <label htmlFor="contact-email">
          Work email <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          required
          aria-invalid={fieldHasError("email")}
        />
      </div>

      <div className="form-field">
        <label htmlFor="contact-company">
          Company <span className="optional-label">Optional</span>
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder="Company name"
        />
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">
          How can we help? <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Tell us a little about your plans..."
          required
          aria-invalid={fieldHasError("message")}
        />
      </div>

      {/* SilentForms spam honeypot */}
      <div
        style={{
          position: "absolute",
          left: "-9999px",
        }}
        aria-hidden="true"
      >
        <input
          type="text"
          name="sf_extra"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {notice && (
        <p
          className={`form-notice ${
            notice.kind === "error"
              ? "form-notice-error"
              : "form-notice-success"
          }`}
          role={notice.kind === "error" ? "alert" : "status"}
        >
          {notice.message}
        </p>
      )}

      <button
        className="button button-accent form-submit"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Submitting..." : "Send enquiry"}
        <ArrowUpRight aria-hidden="true" size={17} />
      </button>

      <p className="form-disclaimer">
        Your enquiry will be securely submitted to Fazero International.
      </p>
    </form>
  );
}
