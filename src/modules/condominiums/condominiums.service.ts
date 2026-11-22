import { CreateCondominiumDTO, UpdateCondominiumDTO } from './condominium.dtos';
import { ConflictException } from '../../exceptions/conflict.exception';
import { condominiumsTable } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { db } from '../../db';

export class CondominiumService {
  async create(dto: CreateCondominiumDTO) {
    const existingCondominium = await db.query.condominiumsTable.findFirst({
      where: eq(condominiumsTable.cnpj, dto.cnpj),
    });

    if (existingCondominium) {
      throw new ConflictException('CNPJ is already in use');
    }

    const [newCondominium] = await db
      .insert(condominiumsTable)
      .values({
        tradeName: dto.tradeName,
        legalName: dto.legalName,
        cnpj: dto.cnpj,
        street: dto.street,
        neighborhood: dto.neighborhood,
        number: dto.number,
        complement: dto.complement,
        city: dto.city,
        state: dto.state,
        postalCode: dto.postalCode,
      })
      .returning();

    return newCondominium;
  }

  async findAll() {
    return db.query.condominiumsTable.findMany();
  }

  async findById(condominiumId: string) {
    return db.query.condominiumsTable.findFirst({
      where: eq(condominiumsTable.id, condominiumId),
    });
  }

  async update(condominiumId: string, update: UpdateCondominiumDTO) {
    const [updatedCondominium] = await db
      .update(condominiumsTable)
      .set(update)
      .where(eq(condominiumsTable.id, condominiumId))
      .returning();

    return updatedCondominium;
  }

  async delete(condominiumId: string) {
    const [deletedCondominium] = await db
      .delete(condominiumsTable)
      .where(eq(condominiumsTable.id, condominiumId))
      .returning();

    return deletedCondominium;
  }
}
