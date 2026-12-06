import { capitalizeWord } from '../../@shared/utils';
import z from 'zod';

export const createGroupDTO = z.object({
  name: z.string().min(1).max(100).transform(capitalizeWord),
});

export const updateGroupDTO = createGroupDTO.partial();

export const groupIdDTO = z.object({
  groupId: z.uuid(),
});

export type CreateGroupDTO = z.infer<typeof createGroupDTO>;
export type UpdateGroupDTO = z.infer<typeof updateGroupDTO>;
export type GroupIdDTO = z.infer<typeof groupIdDTO>;
