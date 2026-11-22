import z from 'zod';

export const createUserDTO = z.object({
  name: z
    .string()
    .trim()
    .min(3)
    .max(255)
    .transform((value) =>
      value
        .toLowerCase()
        .split(/\s+/)
        .map((w) => `${w.at(0)?.toUpperCase()}${w.slice(1)}`)
        .join(' '),
    ),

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
