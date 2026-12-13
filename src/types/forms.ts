
import { z } from "zod";
import { registerEventSchema } from "@/types/event-registration.schema";

export const joinSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  department: z.string().min(1, "Select your department"),
  year: z.enum(["1", "2", "3", "4"]),
  interests: z.array(z.string()).min(1, "Pick at least one interest"),
  githubUrl: z.string().url().optional().or(z.literal("")),
  motivation: z
    .string()
    .trim()
    .min(20, "Tell us a little more (20+ characters)")
    .max(1000),
});
export type JoinInput = z.infer<typeof joinSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80).default(""),
  email: z.string().trim().email("Enter a valid email address").default(""),
  subject: z.string().trim().min(3, "Subject is too short").max(120).default(""),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000)
    .default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const registrationSchema = registerEventSchema;
export type RegistrationInput = z.infer<typeof registrationSchema>;
