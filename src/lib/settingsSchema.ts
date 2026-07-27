import { z } from 'zod';

export const settingsSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;
