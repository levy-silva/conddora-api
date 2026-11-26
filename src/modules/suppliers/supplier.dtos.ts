import { cpf, cnpj } from 'cpf-cnpj-validator';
import z from 'zod';

const supplierSchema = z.object({
  legalName: z.string().trim().min(3).max(255),

  tradeName: z.string().trim().min(3).max(255).optional(),

  email: z.email().optional(),

  personType: z.enum(['individual', 'company']),

  taxId: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, '')),
});

export const createSupplierDTO = supplierSchema.superRefine((data, ctx) => {
  if (data.personType === 'individual') {
    if (!cpf.isValid(data.taxId)) {
      ctx.addIssue({
        code: 'custom',
        path: ['taxId'],
        message: 'Invalid CPF',
      });
    }
  }

  if (data.personType === 'company') {
    if (!cnpj.isValid(data.taxId)) {
      ctx.addIssue({
        code: 'custom',
        path: ['taxId'],
        message: 'Invalid CNPJ',
      });
    }
  }
});

export const updateSupplierDTO = supplierSchema
  .partial()
  .superRefine((data, ctx) => {
    if (!data.personType || !data.taxId) return;

    if (data.personType === 'individual' && !cpf.isValid(data.taxId)) {
      ctx.addIssue({
        code: 'custom',
        path: ['taxId'],
        message: 'Invalid CPF',
      });
    }

    if (data.personType === 'company' && !cnpj.isValid(data.taxId)) {
      ctx.addIssue({
        code: 'custom',
        path: ['taxId'],
        message: 'Invalid CNPJ',
      });
    }
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const supplierIdDTO = z.object({
  supplierId: z.uuid(),
});

export type CreateSupplierDTO = z.infer<typeof createSupplierDTO>;
export type UpdateSupplierDTO = z.infer<typeof updateSupplierDTO>;
export type SupplierIdDTO = z.infer<typeof supplierIdDTO>;
