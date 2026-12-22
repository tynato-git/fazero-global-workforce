export type EnquiryFields = {
  name: string;
  email: string;
  company?: string;
  message: string;
};

type ValidationResult =
  | { valid: true }
  | {
      valid: false;
      field: "name" | "email" | "message";
      message: string;
    };

export function validateEnquiry(enquiry: EnquiryFields): ValidationResult {
  const name = enquiry.name.trim();
  const email = enquiry.email.trim();
  const message = enquiry.message.trim();

  if (!name) {
    return {
      valid: false,
      field: "name",
      message: "Please enter your name.",
    };
  }

  if (name.length > 100) {
    return {
      valid: false,
      field: "name",
      message: "Your name must be under 100 characters.",
    };
  }

  if (!email) {
    return {
      valid: false,
      field: "email",
      message: "Please enter your email address.",
    };
  }

  if (email.length > 254) {
    return {
      valid: false,
      field: "email",
      message: "Please enter a valid email address.",
    };
  }

  const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

  if (!emailPattern.test(email)) {
    return {
      valid: false,
      field: "email",
      message: "Please enter a valid email address.",
    };
  }

  if (!message) {
    return {
      valid: false,
      field: "message",
      message: "Please enter your enquiry.",
    };
  }

  if (message.length < 10) {
    return {
      valid: false,
      field: "message",
      message: "Please provide at least 10 characters.",
    };
  }

  if (message.length > 5000) {
    return {
      valid: false,
      field: "message",
      message: "Your message must be under 5000 characters.",
    };
  }

  return { valid: true };
}
