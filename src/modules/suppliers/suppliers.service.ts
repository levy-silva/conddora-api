import { ConflictException } from '../../exceptions/conflict.exception';
import { NotFoundException } from '../../exceptions/notfound.exception';
import { CreateSupplierDTO, UpdateSupplierDTO } from './supplier.dtos';
import { suppliersTable } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { db } from '../../db';

export class SupplierService {
  async create(dto: CreateSupplierDTO) {
    const existingSupplier = await db.query.suppliersTable.findFirst({
      where: eq(suppliersTable.taxId, dto.taxId),
      columns: { id: true },
    });

    if (existingSupplier) {
      throw new ConflictException('A supplier with this tax ID already exists');
    }

    const [newSupplier] = await db
      .insert(suppliersTable)
      .values({
        legalName: dto.legalName,
        tradeName: dto.tradeName,
        personType: dto.personType,
        email: dto.email,
        taxId: dto.taxId,
      })
      .returning({
        id: suppliersTable.id,
        tradeName: suppliersTable.tradeName,
        legalName: suppliersTable.legalName,
        personType: suppliersTable.personType,
        taxId: suppliersTable.taxId,
      });

    return newSupplier;
  }

  async findAll() {
    return db.query.suppliersTable.findMany({
      columns: {
        id: true,
        legalName: true,
        tradeName: true,
        personType: true,
        taxId: true,
      },
    });
  }

  async findById(supplierId: string) {
    const supplier = await db.query.suppliersTable.findFirst({
      where: eq(suppliersTable.id, supplierId),
      columns: {
        id: true,
        legalName: true,
        tradeName: true,
        personType: true,
        taxId: true,
      },
    });

    if (!supplier) {
      throw new NotFoundException('Supplier not found');
    }

    return supplier;
  }

  async update(supplierId: string, update: UpdateSupplierDTO) {
    if (update.taxId) {
      const existingSupplier = await db.query.suppliersTable.findFirst({
        where: eq(suppliersTable.taxId, update.taxId),
        columns: { id: true },
      });

      if (existingSupplier) {
        throw new ConflictException(
          'A supplier with this tax ID already exists',
        );
      }
    }

    const [updatedSupplier] = await db
      .update(suppliersTable)
      .set(update)
      .where(eq(suppliersTable.id, supplierId))
      .returning({
        id: suppliersTable.id,
        tradeName: suppliersTable.tradeName,
        legalName: suppliersTable.legalName,
        personType: suppliersTable.personType,
        taxId: suppliersTable.taxId,
      });

    if (!updatedSupplier) {
      throw new NotFoundException('Supplier not found');
    }

    return updatedSupplier;
  }

  async delete(supplierId: string) {
    const [deletedSupplier] = await db
      .delete(suppliersTable)
      .where(eq(suppliersTable.id, supplierId))
      .returning({
        id: suppliersTable.id,
        tradeName: suppliersTable.tradeName,
        legalName: suppliersTable.legalName,
        personType: suppliersTable.personType,
        taxId: suppliersTable.taxId,
      });

    if (!deletedSupplier) {
      throw new NotFoundException('Supplier not found');
    }

    return deletedSupplier;
  }
}
