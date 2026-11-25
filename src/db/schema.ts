import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  decimal,
  date,
  timestamp,
  index,
  unique,
  primaryKey,
} from 'drizzle-orm/pg-core';

import { relations } from 'drizzle-orm';
import { v7 } from 'uuid';

const id = {
  id: uuid('id')
    .primaryKey()
    .$defaultFn(() => v7()),
};

const timestamptz = {
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),

  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdateFn(() => new Date()),
};

// USERS TABLE
export const usersTable = pgTable('users', {
  ...id,
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash').notNull(),
  ...timestamptz,
});

// CONDOMINIUMS TABLE
export const condominiumsTable = pgTable('condominiums', {
  ...id,
  tradeName: varchar('trade_name', { length: 255 }),
  legalName: varchar('legal_name', { length: 255 }).notNull(),
  cnpj: varchar('cnpj', { length: 14 }).notNull().unique(),
  street: varchar('street', { length: 255 }).notNull(),
  neighborhood: varchar('neighborhood', { length: 255 }).notNull(),
  number: varchar('number', { length: 20 }),
  complement: varchar('complement', { length: 255 }),
  city: varchar('city', { length: 255 }).notNull(),
  state: varchar('state', { length: 2 }).notNull(),
  postalCode: varchar('postal_code', { length: 8 }).notNull(),
  ...timestamptz,
});

// UNITS TABLE
export const unitsTable = pgTable(
  'units',
  {
    ...id,
    identifier: varchar('identifier', { length: 20 }).notNull(),
    block: varchar('block', { length: 20 }),
    floor: varchar('floor', { length: 20 }),

    condominiumId: uuid('condominium_id')
      .notNull()
      .references(() => condominiumsTable.id, {
        onDelete: 'restrict',
        onUpdate: 'cascade',
      }),

    ...timestamptz,
  },
  (table) => [
    unique('units_condominium_identifier_unique').on(
      table.condominiumId,
      table.identifier,
    ),
  ],
);

// UNIT MEMBERS TABLE
export const unitMemberRole = pgEnum('unit_member_role', [
  'owner',
  'tenant',
  'resident',
]);

export const unitMembersTable = pgTable(
  'unit_members',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => usersTable.id, {
        onDelete: 'cascade',
        onUpdate: 'cascade',
      }),

    unitId: uuid('unit_id')
      .notNull()
      .references(() => unitsTable.id, {
        onDelete: 'cascade',
        onUpdate: 'cascade',
      }),

    role: unitMemberRole('role').notNull(),
  },
  (table) => [
    primaryKey({
      columns: [table.userId, table.unitId],
    }),

    index('unit_members_unit_id_idx').on(table.unitId),
  ],
);

// POSITIONS TABLE
export const positionsTable = pgTable('positions', {
  ...id,
  name: varchar('name', { length: 100 }).notNull().unique(),
  ...timestamptz,
});

// EMPLOYEES TABLE
export const employeesTable = pgTable(
  'employees',
  {
    ...id,
    name: varchar('name', { length: 255 }).notNull(),
    cpf: varchar('cpf', { length: 11 }).notNull().unique(),
    phone: varchar('phone', { length: 20 }),
    admissionDate: date('admission_date').notNull(),
    terminationDate: date('termination_date'),

    userId: uuid('user_id').references(() => usersTable.id, {
      onDelete: 'set null',
    }),

    condominiumId: uuid('condominium_id')
      .notNull()
      .references(() => condominiumsTable.id, {
        onDelete: 'restrict',
        onUpdate: 'cascade',
      }),

    positionId: uuid('position_id')
      .notNull()
      .references(() => positionsTable.id, {
        onDelete: 'restrict',
      }),

    ...timestamptz,
  },
  (table) => [
    unique('employees_condominium_cpf_unique').on(
      table.condominiumId,
      table.cpf,
    ),

    unique('employees_condominium_user_unique').on(
      table.condominiumId,
      table.userId,
    ),

    index('employees_condominium_id_idx').on(table.condominiumId),
    index('employees_position_id_idx').on(table.positionId),
  ],
);

//GROUPS TABLE
export const groupsTable = pgTable('groups', {
  ...id,
  name: varchar('name', { length: 100 }).notNull().unique(),
  ...timestamptz,
});

// CLASSES TABLE
export const classesTable = pgTable('classes', {
  ...id,
  code: varchar('code', { length: 20 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull().unique(),

  groupId: uuid('group_id')
    .notNull()
    .references(() => groupsTable.id, {
      onDelete: 'restrict',
      onUpdate: 'cascade',
    }),
  ...timestamptz,
});

// SUPPLIERS TABLE
export const suppliersPersonType = pgEnum('suppliers_person_type', [
  'individual',
  'company',
]);

export const suppliersTable = pgTable('suppliers', {
  ...id,
  tradeName: varchar('trade_name', { length: 255 }),
  legalName: varchar('legal_name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }),
  taxId: varchar('tax_id', { length: 14 }).notNull().unique(),
  personType: suppliersPersonType('person_type').notNull(),
  ...timestamptz,
});

// ACCOUNTS PAYABLE TABLE
export const paymentMethod = pgEnum('payment_method', [
  'pix',
  'ted',
  'tev',
  'credit',
  'debit',
  'cash',
]);

export const accountsPayableTable = pgTable(
  'accounts_payable',
  {
    ...id,
    amount: decimal('amount', {
      precision: 15,
      scale: 2,
    }).notNull(),

    dueDate: date('due_date'),
    paymentDate: timestamp('payment_date', { withTimezone: true }),
    paymentMethod: paymentMethod('payment_method'),
    nf: varchar('nf', { length: 20 }),

    condominiumId: uuid('condominium_id')
      .notNull()
      .references(() => condominiumsTable.id, {
        onDelete: 'restrict',
        onUpdate: 'cascade',
      }),

    classId: uuid('class_id')
      .notNull()
      .references(() => classesTable.id, {
        onDelete: 'restrict',
        onUpdate: 'cascade',
      }),

    supplierId: uuid('supplier_id')
      .notNull()
      .references(() => suppliersTable.id, {
        onDelete: 'restrict',
        onUpdate: 'cascade',
      }),

    ...timestamptz,
  },
  (table) => [
    index('accounts_payable_condominium_id_idx').on(table.condominiumId),
    index('accounts_payable_supplier_id_idx').on(table.supplierId),
    index('accounts_payable_class_id_idx').on(table.classId),
    index('accounts_payable_due_date_idx').on(table.dueDate),
    index('accounts_payable_payment_date_idx').on(table.paymentDate),
  ],
);

// USERS
export const usersRelations = relations(usersTable, ({ many }) => ({
  unitMembers: many(unitMembersTable),
}));

// CONDOMINIUMS
export const condominiumsRelations = relations(
  condominiumsTable,
  ({ many }) => ({
    units: many(unitsTable),
    employees: many(employeesTable),
    accountsPayable: many(accountsPayableTable),
  }),
);

// UNITS
export const unitsRelations = relations(unitsTable, ({ one, many }) => ({
  condominium: one(condominiumsTable, {
    fields: [unitsTable.condominiumId],
    references: [condominiumsTable.id],
  }),

  unitMembers: many(unitMembersTable),
}));

// UNIT MEMBERS
export const unitMembersRelations = relations(unitMembersTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [unitMembersTable.userId],
    references: [usersTable.id],
  }),

  unit: one(unitsTable, {
    fields: [unitMembersTable.unitId],
    references: [unitsTable.id],
  }),
}));

// POSITIONS
export const positionsRelations = relations(positionsTable, ({ many }) => ({
  employees: many(employeesTable),
}));

// EMPLOYEES
export const employeesRelations = relations(employeesTable, ({ one }) => ({
  position: one(positionsTable, {
    fields: [employeesTable.positionId],
    references: [positionsTable.id],
  }),

  condominium: one(condominiumsTable, {
    fields: [employeesTable.condominiumId],
    references: [condominiumsTable.id],
  }),
}));

// GROUPS
export const groupsRelations = relations(groupsTable, ({ many }) => ({
  classes: many(classesTable),
}));

// CLASSES
export const classesRelations = relations(classesTable, ({ one, many }) => ({
  group: one(groupsTable, {
    fields: [classesTable.groupId],
    references: [groupsTable.id],
  }),

  accountsPayable: many(accountsPayableTable),
}));

// SUPPLIERS
export const suppliersRelations = relations(suppliersTable, ({ many }) => ({
  accountsPayable: many(accountsPayableTable),
}));

// ACCOUNTS PAYABLE
export const accountsPayableRelations = relations(
  accountsPayableTable,
  ({ one }) => ({
    condominium: one(condominiumsTable, {
      fields: [accountsPayableTable.condominiumId],
      references: [condominiumsTable.id],
    }),

    class: one(classesTable, {
      fields: [accountsPayableTable.classId],
      references: [classesTable.id],
    }),

    supplier: one(suppliersTable, {
      fields: [accountsPayableTable.supplierId],
      references: [suppliersTable.id],
    }),
  }),
);
