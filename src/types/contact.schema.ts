
import { z } from "zod";

export const contactInquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(80, "Name cannot exceed 80 characters"),

    email: z
      .string()
      .trim()
      .email("Invalid email address")
      .toLowerCase(),

    phone: z
      .string()
      .trim()
      .regex(/^\+?\d{10,15}$/, "Phone must contain 10-15 digits")
      .optional()
      .or(z.literal("")),

    inquiryType: z.enum([
      "GENERAL",
      "PROJECT",
      "COLLABORATION",
      "SPONSORSHIP",
      "MEMBERSHIP",
      "OTHER",
    ]).default("GENERAL"),

    subject: z
      .string()
      .trim()
      .min(3, "Subject must be at least 3 characters")
      .max(120, "Subject cannot exceed 120 characters"),

    message: z
      .string()
      .trim()
      .min(10, "Message must be at least 10 characters")
      .max(2000, "Message cannot exceed 2000 characters"),

    organization: z
      .string()
      .trim()
      .max(100, "Organization cannot exceed 100 characters")
      .optional(),

    consent: z.literal(true).optional(),

    website: z.literal("").optional(),
  })
  .strict();

export type ContactInquiryInput = z.infer<
  typeof contactInquirySchema
>;

export const contactInquiryExamples = {
 valid: {
    name: "Asha",
    email: "asha@example.com",
    phone: "+919876543210",
    inquiryType: "GENERAL",
    subject: "General inquiry",
    message: "I would like to know more about your organization.",
    organization: "Example Organization",
    consent: true,
    website: "",
  },

  invalid: [
    // Short name
    {
      name: "A",
      email: "asha@example.com",
      inquiryType: "GENERAL",
      subject: "Hello",
      message: "I would like to know more.",
      consent: true,
    },

    // Invalid email
    {
      name: "Asha",
      email: "invalid-email",
      inquiryType: "GENERAL",
      subject: "Hello",
      message: "I would like to know more.",
      consent: true,
    },

    // Empty message
    {
      name: "Asha",
      email: "asha@example.com",
      inquiryType: "GENERAL",
      subject: "Hello",
      message: "",
      consent: true,
    },

    // Missing consent
    {
      name: "Asha",
      email: "asha@example.com",
      inquiryType: "GENERAL",
      subject: "Hello",
      message: "I would like to know more.",
    },

    // Honeypot filled
    {
      name: "Asha",
      email: "asha@example.com",
      inquiryType: "GENERAL",
      subject: "Hello",
      message: "I would like to know more.",
      consent: true,
      website: "spam",
    },

    // Unknown field
    {
      name: "Asha",
      email: "asha@example.com",
      inquiryType: "GENERAL",
      subject: "Hello",
      message: "I would like to know more.",
      consent: true,
      extraField: "not allowed",
    },
  ],
};