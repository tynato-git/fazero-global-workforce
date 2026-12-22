export type EnquiryFields = {
  name: string;
  email: string;
  company?: string;
  message: string;
};

export type EnquiryValidation =
  | { valid: true }
  | { valid: false; field: "name" | "email" | "message"; message: string };

export function validateEnquiry(fields: EnquiryFields): EnquiryValidation {
  if (!fields.name.trim()) {
    return { valid: false, field: "name", message: "Please enter your name." };
  }

  const email = fields.email.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, field: "email", message: "Please enter a valid email address." };
  }

  if (!fields.message.trim()) {
    return { valid: false, field: "message", message: "Please tell us how we can help." };
  }

  return { valid: true };
}

export function buildEnquiryMailto(fields: EnquiryFields): string {
  const body = [
    `Name: ${fields.name.trim()}`,
    `Email: ${fields.email.trim()}`,
    `Company: ${fields.company?.trim() || "Not provided"}`,
    "",
    fields.message.trim(),
  ].join("\n");
  const query = new URLSearchParams({
    subject: "Website enquiry — Fazero International",
    body,
  });

  return `mailto:fazerointernational@gmail.com?${query.toString()}`;
}