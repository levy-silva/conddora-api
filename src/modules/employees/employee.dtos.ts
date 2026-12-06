import { capitalizeWord } from '../../@shared/utils';
import { cpf } from 'cpf-cnpj-validator';
import z from 'zod';

export const createEmployeeDTO = z.object({
  name: z.string().min(3).max(255).transform(capitalizeWord),

  cpf: z
    .string()
    .min(11)
    .max(14)
    .transform((value) => value.replace(/\D/g, ''))
    .refine((value) => cpf.isValid(value), {
      message: 'Invalid CPF',
    }),
});
