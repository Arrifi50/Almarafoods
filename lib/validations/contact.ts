import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'required'),
  company: z.string().trim().optional(),
  email: z.string().trim().email('invalidEmail'),
  phone: z.string().trim().optional(),
  message: z.string().trim().min(2, 'required'),
  _honeypot: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
