import z from 'zod';

export const registerSchema = z.object({
  email: z.email().max(255).toLowerCase(),
  password: z.string().max(255),
  role: z.enum(['CANDIDATE', 'RECRUITER']),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
