import z from 'zod';

export const createClassDTO = z.object({
  name: z.string().min(1).max(100),

  code: z.string().min(1).max(20),
});

export const updateClassDTO = createClassDTO.partial();

export const classIdDTO = z.object({
  classId: z.uuid(),
});

export type CreateClassDTO = z.infer<typeof createClassDTO>;
export type UpdateClassDTO = z.infer<typeof updateClassDTO>;
export type ClassIdDTO = z.infer<typeof classIdDTO>;
