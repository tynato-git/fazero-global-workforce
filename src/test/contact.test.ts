import { describe, expect, it } from "vitest";

import { buildEnquiryMailto, validateEnquiry } from "../lib/contact";

describe("enquiry form", () => {
  it("requires a name", () => {
    expect(
      validateEnquiry({ name: "  ", email: "hello@example.com", message: "Let's talk" }),
    ).toEqual({
      valid: false,
      field: "name",
      message: "Please enter your name.",
    });
  });

  it("requires a valid email address", () => {
    expect(validateEnquiry({ name: "Sam", email: "not-an-email", message: "Let's talk" })).toEqual({
      valid: false,
      field: "email",
      message: "Please enter a valid email address.",
    });
  });

  it("requires a message", () => {
    expect(validateEnquiry({ name: "Sam", email: "hello@example.com", message: " " })).toEqual({
      valid: false,
      field: "message",
      message: "Please tell us how we can help.",
    });
  });

  it("creates a prefilled email draft for the named inbox", () => {
    const mailto = buildEnquiryMailto({
      name: "Sam Example",
      email: "sam@example.com",
      company: "Example Co",
      message: "We are hiring in Europe.",
    });
    const parsed = new URL(mailto);

    expect(parsed.protocol).toBe("mailto:");
    expect(parsed.pathname).toBe("fazerointernational@gmail.com");
    expect(parsed.searchParams.get("subject")).toContain("Fazero International");
    expect(parsed.searchParams.get("body")).toContain("We are hiring in Europe.");
  });
});
