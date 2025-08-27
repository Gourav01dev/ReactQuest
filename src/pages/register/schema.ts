import z from "zod";

export const RegisterSchema = z
  .object({
    fullName: z
      .string()
      .min(3, "Full name must be at least 3 characters.")
      .regex(/^[a-zA-Z0-9_ ]+$/, "Full name can only contain letters, numbers, spaces, and underscores."),
    username: z.string().min(3, "Username must be at least 3 characters."),
    email: z.string().email("Enter a valid email address."),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(6, "Password confirmation must be at least 6 characters."),
    acceptTerms: z.boolean().refine((v) => v === true, "You must accept the Terms & Conditions."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof RegisterSchema>;