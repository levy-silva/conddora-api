import { ConflictException } from '../../exceptions/conflict.exception';
import { CreateGroupDTO, UpdateGroupDTO } from './group.dtos';
import { groupsTable } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { db } from '../../db';

export class GroupService {
  async create(dto: CreateGroupDTO) {
    const existingGroup = await db.query.groupsTable.findFirst({
      where: eq(groupsTable.name, dto.name),
      columns: { id: true },
    });

    if (existingGroup) {
      throw new ConflictException('A group with this name already exists');
    }

    const [newGroup] = await db
      .insert(groupsTable)
      .values({
        name: dto.name,
      })
      .returning();

    return newGroup;
  }

  async findAll() {
    return db.query.groupsTable.findMany();
  }

  async findById(groupId: string) {
    return db.query.groupsTable.findFirst({
      where: eq(groupsTable.id, groupId),
    });
  }

  async update(groupId: string, update: UpdateGroupDTO) {
    const [updatedGroup] = await db
      .update(groupsTable)
      .set(update)
      .where(eq(groupsTable.id, groupId))
      .returning();

    return updatedGroup;
  }

  async delete(groupId: string) {
    const [deletedGroup] = await db
      .delete(groupsTable)
      .where(eq(groupsTable.id, groupId))
      .returning();

    return deletedGroup;
  }
}
