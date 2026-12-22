import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";

import { buildEnquiryMailto, validateEnquiry } from "../lib/contact";

type FormNotice =
  | { kind: "error"; field: "name" | "email" | "message"; message: string }
  | { kind: "success"; message: string }
  | null;

export function ContactForm() {
  const [notice, setNotice] = useState<FormNotice>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const enquiry = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      message: String(formData.get("message") ?? ""),
    };
    const result = validateEnquiry(enquiry);

    if (!result.valid) {
      setNotice({ kind: "error", field: result.field, message: result.message });
      return;
    }

    window.open(buildEnquiryMailto(enquiry), "_blank", "noopener,noreferrer");
    setNotice({
      kind: "success",
      message: "Your email app should open with your enquiry. Please press send there to deliver it.",
    });
  }

  const fieldHasError = (field: "name" | "email" | "message") => notice?.kind === "error" && notice.field === field;

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="contact-name">Your name <span aria-hidden="true">*</span></label>
        <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Name" required aria-invalid={fieldHasError("name")} />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Work email <span aria-hidden="true">*</span></label>
        <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required aria-invalid={fieldHasError("email")} />
      </div>
      <div className="form-field">
        <label htmlFor="contact-company">Company <span className="optional-label">Optional</span></label>
        <input id="contact-company" name="company" type="text" autoComplete="organization" placeholder="Company name" />
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">How can we help? <span aria-hidden="true">*</span></label>
        <textarea id="contact-message" name="message" rows={4} placeholder="Tell us a little about your plans..." required aria-invalid={fieldHasError("message")} />
      </div>
      {notice && (
        <p className={`form-notice ${notice.kind === "error" ? "form-notice-error" : "form-notice-success"}`} role={notice.kind === "error" ? "alert" : "status"}>
          {notice.message}
        </p>
      )}
      <button className="button button-accent form-submit" type="submit">
        Open email draft <ArrowUpRight aria-hidden="true" size={17} />
      </button>
      <p className="form-disclaimer">Submitting opens your email app. This website doesn’t store your details.</p>
    </form>
  );
}