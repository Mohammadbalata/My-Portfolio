import { z } from "zod";

export const projectTypes = [
  "Freelance project",
  "Full-time role",
  "Just saying hi",
] as const;

export const budgetRanges = [
  "<$5K",
  "$5K–$15K",
  "$15K–$50K",
  "$50K+",
  "Not sure yet",
] as const;

export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name"),
    email: z.string().trim().email("Please enter a valid email"),
    projectType: z.enum(projectTypes, {
      errorMap: () => ({ message: "Choose a project type" }),
    }),
    budget: z.enum(budgetRanges).optional(),
    message: z
      .string()
      .trim()
      .min(20, "Tell me a bit more — at least 20 characters"),
  })
  .superRefine((val, ctx) => {
    if (val.projectType === "Freelance project" && !val.budget) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["budget"],
        message: "Pick a budget range",
      });
    }
  });

export type ContactInput = z.infer<typeof contactSchema>;
