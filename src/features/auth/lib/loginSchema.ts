import z from 'zod';

export const loginSchema = z.object({
  email: z.email().max(255).toLowerCase(),
  password: z.string().max(255),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
