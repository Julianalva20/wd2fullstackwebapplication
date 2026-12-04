/*
 * Yassine Ouzzi | December 4, 2026
 * This file defines the validation rules for the login and sign-up form.
 * It takes the email and password typed by the user.
 * It uses Zod to check that the email looks valid and the password has at least 6 characters.
 * It outputs the loginSchema and the LoginInput type used by LoginForm.
 */
import { z } from "zod";

export const loginSchema = z.object({
  email: z.email({ error: "That does not look like an email address." }),
  password: z.string().min(6, { error: "At least 6 characters." }),
});

export type LoginInput = z.infer<typeof loginSchema>;
