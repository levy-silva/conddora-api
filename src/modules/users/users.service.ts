import { ConflictException } from '../../exceptions/conflict.exception';
import { CreateUserDTO, UpdateUserDTO } from './user.dtos';
import { usersTable } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { db } from '../../db';
import argon2 from 'argon2';

export class UserService {
  async create(dto: CreateUserDTO) {
    const existingUser = await this.findByEmail(dto.email);

    if (existingUser) {
      throw new ConflictException('Email address is already in use');
    }

    const passwordHash = await argon2.hash(dto.password);

    const [newUser] = await db
      .insert(usersTable)
      .values({
        name: dto.name,
        email: dto.email,
        passwordHash,
      })
      .returning({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
      });

    return newUser;
  }

  async findAll() {
    return db.query.usersTable.findMany({
      columns: {
        id: true,
        name: true,
        email: true,
      },
    });
  }

  async findById(userId: string) {
    return db.query.usersTable.findFirst({
      where: eq(usersTable.id, userId),
      columns: {
        id: true,
        name: true,
        email: true,
      },
    });
  }

  async findByEmail(email: string) {
    return db.query.usersTable.findFirst({
      where: eq(usersTable.email, email),
      columns: {
        id: true,
        name: true,
        email: true,
        passwordHash: true,
      },
    });
  }

  async update(userId: string, update: UpdateUserDTO) {
    const [updatedUser] = await db
      .update(usersTable)
      .set(update)
      .where(eq(usersTable.id, userId))
      .returning({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
      });

    return updatedUser;
  }

  async delete(userId: string) {
    const [deletedUser] = await db
      .delete(usersTable)
      .where(eq(usersTable.id, userId))
      .returning({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
      });

    return deletedUser;
  }
}
