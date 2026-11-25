import { NotFoundException } from '../../exceptions/notfound.exception';
import { ConflictException } from '../../exceptions/conflict.exception';
import { CreateClassDTO, UpdateClassDTO } from './class.dtos';
import { classesTable, groupsTable } from '../../db/schema';
import { and, eq, ne, or } from 'drizzle-orm';
import { db } from '../../db';

export class ClassService {
  async create(groupId: string, dto: CreateClassDTO) {
    const [group, existingClass] = await Promise.all([
      db.query.groupsTable.findFirst({
        where: eq(groupsTable.id, groupId),
        columns: { name: true },
      }),
      db.query.classesTable.findFirst({
        where: or(
          eq(classesTable.name, dto.name),
          eq(classesTable.code, dto.code),
        ),
        columns: { id: true },
      }),
    ]);

    if (!group) {
      throw new NotFoundException('Group not found');
    }

    if (existingClass) {
      throw new ConflictException('Class name or code already exists');
    }

    const [newClass] = await db
      .insert(classesTable)
      .values({
        name: dto.name,
        code: dto.code,
        groupId: groupId,
      })
      .returning({
        id: classesTable.id,
        code: classesTable.code,
        name: classesTable.name,
      });

    return { ...newClass, group: group.name };
  }

  async findAll() {
    const classes = await db.query.classesTable.findMany({
      columns: {
        id: true,
        code: true,
        name: true,
      },
      with: {
        group: {
          columns: {
            name: true,
          },
        },
      },
      orderBy: (classes, { asc }) => [asc(classes.code)],
    });

    return classes.map((cls) => ({
      id: cls.id,
      code: cls.code,
      name: cls.name,
      group: cls.group.name,
    }));
  }

  async findAllByGroup(groupId: string) {
    const existingGroup = await db.query.groupsTable.findFirst({
      where: eq(groupsTable.id, groupId),
      columns: { name: true },
    });

    if (!existingGroup) {
      throw new NotFoundException('Group not found');
    }

    const classes = await db.query.classesTable.findMany({
      where: eq(classesTable.groupId, groupId),
      columns: {
        id: true,
        code: true,
        name: true,
      },
      orderBy: (classes, { asc }) => [asc(classes.code)],
    });

    return classes.map((cls) => ({
      id: cls.id,
      code: cls.code,
      name: cls.name,
      group: existingGroup.name,
    }));
  }

  async findById(classId: string) {
    const finantialClass = await db.query.classesTable.findFirst({
      where: eq(classesTable.id, classId),
      columns: {
        id: true,
        name: true,
        code: true,
      },
    });

    if (!finantialClass) {
      throw new NotFoundException('Class not found');
    }

    return finantialClass;
  }

  async update(classId: string, update: UpdateClassDTO) {
    await this.findById(classId);

    if (update.name || update.code) {
      const duplicateClass = await db.query.classesTable.findFirst({
        where: and(
          ne(classesTable.id, classId),
          or(
            update.name ? eq(classesTable.name, update.name) : undefined,
            update.code ? eq(classesTable.code, update.code) : undefined,
          ),
        ),
        columns: { id: true },
      });

      if (duplicateClass) {
        throw new ConflictException('Class name or code already exists');
      }
    }

    const [updatedClass] = await db
      .update(classesTable)
      .set(update)
      .where(eq(classesTable.id, classId))
      .returning({
        id: classesTable.id,
        code: classesTable.code,
        name: classesTable.name,
        groupId: classesTable.groupId,
      });

    return updatedClass;
  }

  async delete(classId: string) {
    const [deletedClass] = await db
      .delete(classesTable)
      .where(eq(classesTable.id, classId))
      .returning({
        id: classesTable.id,
        code: classesTable.code,
        name: classesTable.name,
        groupId: classesTable.groupId,
      });

    if (!deletedClass) {
      throw new NotFoundException('Class not found');
    }

    return deletedClass;
  }
}
