import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";

import { validateEnquiry } from "../lib/contact";

type FormNotice =
  | {
      kind: "error";
      field: "name" | "email" | "message";
      message: string;
    }
  | {
      kind: "success";
      message: string;
    }
  | null;

const SILENTFORMS_URL = "https://silentforms.com/api/submit";

// SilentForms public submission key.
// This is intended for frontend submissions, not dashboard/API access.
const SILENTFORMS_ACCESS_KEY = "2a11a5e14be9a930cc398d8e15aa1bd55042ac8f82cb550b8d9a41f1a180f51f";

export function ContactForm() {
  const [notice, setNotice] = useState<FormNotice>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const enquiry = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    const result = validateEnquiry(enquiry);

    if (!result.valid) {
      setNotice({
        kind: "error",
        field: result.field,
        message: result.message,
      });

      return;
    }

    // Update the submitted values with trimmed input.
    formData.set("name", enquiry.name);
    formData.set("email", enquiry.email);
    formData.set("company", enquiry.company);
    formData.set("message", enquiry.message);

    setIsSubmitting(true);
    setNotice(null);

    try {
      const response = await fetch(SILENTFORMS_URL, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      form.reset();

      setNotice({
        kind: "success",
        message:
          "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.",
      });
    } catch (error) {
      console.error("SilentForms submission error:", error);

      setNotice({
        kind: "error",
        field: "message",
        message: "Unable to submit your enquiry right now. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldHasError = (field: "name" | "email" | "message") =>
    notice?.kind === "error" && notice.field === field;

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {/* SilentForms public submission key */}
      <input type="hidden" name="accessKey" value={SILENTFORMS_ACCESS_KEY} />

      {/* Email subject */}
      <input type="hidden" name="subject" value="Website enquiry — Fazero International" />

      {/* Name */}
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
          maxLength={100}
          aria-invalid={fieldHasError("name")}
          aria-describedby={fieldHasError("name") ? "contact-name-error" : undefined}
        />

        {fieldHasError("name") && (
          <p id="contact-name-error" className="form-notice form-notice-error">
            {notice?.kind === "error" ? notice.message : ""}
          </p>
        )}
      </div>

      {/* Work email */}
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
          maxLength={254}
          aria-invalid={fieldHasError("email")}
          aria-describedby={fieldHasError("email") ? "contact-email-error" : undefined}
        />

        {fieldHasError("email") && (
          <p id="contact-email-error" className="form-notice form-notice-error">
            {notice?.kind === "error" ? notice.message : ""}
          </p>
        )}
      </div>

      {/* Company - optional */}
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
          maxLength={150}
        />
      </div>

      {/* Message */}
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
          minLength={10}
          maxLength={5000}
          aria-invalid={fieldHasError("message")}
          aria-describedby={fieldHasError("message") ? "contact-message-error" : undefined}
        />

        {fieldHasError("message") && (
          <p id="contact-message-error" className="form-notice form-notice-error">
            {notice?.kind === "error" ? notice.message : ""}
          </p>
        )}
      </div>

      {/* SilentForms spam honeypot */}
      <div className="contact-form-honeypot" aria-hidden="true">
        <label htmlFor="contact-spam-field">Leave this field empty</label>

        <input
          id="contact-spam-field"
          name="sf_extra"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Submission button */}
      <button className="button button-accent form-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Send enquiry"}
        <ArrowUpRight aria-hidden="true" size={17} />
      </button>

      {/* Accessible submission status */}
      <div aria-live="polite" aria-atomic="true">
        {notice?.kind === "success" && (
          <p className="form-notice form-notice-success">{notice.message}</p>
        )}

        {notice?.kind === "error" && notice.field === "message" && (
          <p className="form-notice form-notice-error">{notice.message}</p>
        )}
      </div>

      <p className="form-disclaimer">
        Your enquiry will be securely submitted to Fazero International through our form processing
        provider, SilentForms.
      </p>
    </form>
  );
}
