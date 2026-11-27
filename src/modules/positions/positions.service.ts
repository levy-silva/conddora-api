import { ConflictException } from '../../exceptions/conflict.exception';
import { NotFoundException } from '../../exceptions/notfound.exception';
import { CreatePositionDTO, UpdatePositionDTO } from './position.dtos';
import { positionsTable } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { db } from '../../db';

export class PositionService {
  async create(dto: CreatePositionDTO) {
    const existingPosition = await db.query.positionsTable.findFirst({
      where: eq(positionsTable.name, dto.name),
      columns: { id: true },
    });

    if (existingPosition) {
      throw new ConflictException('A position with this name already exists');
    }

    const [newPosition] = await db
      .insert(positionsTable)
      .values({
        name: dto.name,
      })
      .returning({
        id: positionsTable.id,
        name: positionsTable.name,
      });

    return newPosition;
  }

  async findAll() {
    return db.query.positionsTable.findMany({
      columns: {
        id: true,
        name: true,
      },
    });
  }

  async findById(positionId: string) {
    const position = await db.query.positionsTable.findFirst({
      where: eq(positionsTable.id, positionId),
      columns: {
        id: true,
        name: true,
      },
    });

    if (!position) {
      throw new NotFoundException('Position not foun');
    }

    return position;
  }

  async update(positionId: string, update: UpdatePositionDTO) {
    if (update.name) {
      const existingDuplicate = await db.query.positionsTable.findFirst({
        where: eq(positionsTable.name, update.name),
        columns: { id: true },
      });

      if (existingDuplicate) {
        throw new ConflictException('A position with this name already exists');
      }
    }

    const [updatedPosition] = await db
      .update(positionsTable)
      .set(update)
      .where(eq(positionsTable.id, positionId))
      .returning({
        id: positionsTable.id,
        name: positionsTable.name,
      });

    if (!updatedPosition) {
      throw new NotFoundException('Position not found');
    }

    return updatedPosition;
  }

  async delete(positionId: string) {
    const [deletedPosition] = await db
      .delete(positionsTable)
      .where(eq(positionsTable.id, positionId))
      .returning({
        id: positionsTable.id,
        name: positionsTable.name,
      });

    if (!deletedPosition) {
      throw new NotFoundException('Position not found');
    }

    return deletedPosition;
  }
}
