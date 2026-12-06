import z from 'zod';
import { capitalizeWord } from '../../@shared/utils';

export const createUserDTO = z.object({
  name: z
    .string()
    .trim()
    .min(3)
    .max(255)
    .regex(
      /^[\p{L}]+(?:\s+[\p{L}]+)*$/u,
      'Name must contain only letters and spaces',
    )
    .transform(capitalizeWord),

  email: z.email().trim().toLowerCase(),

  password: z.string().min(6).trim(),
});

export const updateUserDTO = createUserDTO.partial();

export const userIdDTO = z.object({
  userId: z.uuid(),
});

export type CreateUserDTO = z.infer<typeof createUserDTO>;
export type UpdateUserDTO = z.infer<typeof updateUserDTO>;
export type UserIdDTO = z.infer<typeof userIdDTO>;
