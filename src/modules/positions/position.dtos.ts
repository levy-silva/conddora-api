import z from 'zod';

export const createPositionDTO = z.object({
  name: z.string().min(3).max(100),
});

export const updatePositionDTO = createPositionDTO.partial();

export const positionIdDTO = z.object({
  positionId: z.uuid(),
});

export type CreatePositionDTO = z.infer<typeof createPositionDTO>;
export type UpdatePositionDTO = z.infer<typeof updatePositionDTO>;
export type PositionIdDTO = z.infer<typeof positionIdDTO>;
