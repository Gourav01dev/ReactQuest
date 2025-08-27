import z from "zod";
export const LoginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  rememberMe: z.boolean().catch(false), 
});

export type LoginFormValues = z.infer<typeof LoginSchema>;
