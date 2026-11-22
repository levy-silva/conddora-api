import { cnpj, UF } from 'cpf-cnpj-validator';
import z from 'zod';

const states: UF[] = [
  'AC',
  'AL',
  'AP',
  'AM',
  'BA',
  'CE',
  'DF',
  'ES',
  'GO',
  'MA',
  'MT',
  'MS',
  'MG',
  'PA',
  'PB',
  'PR',
  'PE',
  'PI',
  'RJ',
  'RN',
  'RS',
  'RO',
  'RR',
  'SC',
  'SP',
  'SE',
  'TO',
];

const capitalizeWord = (value: string) =>
  value
    .toLowerCase()
    .split(/\s+/)
    .map((w) => `${w.at(0)?.toUpperCase()}${w.slice(1)}`)
    .join(' ');

export const createCondominiumDTO = z.object({
  tradeName: z.string().min(3).max(255).transform(capitalizeWord).optional(),

  legalName: z.string().min(10).max(255).transform(capitalizeWord),

  cnpj: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ''))
    .refine((value) => cnpj.isValid(value), {
      message: 'Invalid CNPJ',
    }),

  street: z.string().trim().min(1).max(255).transform(capitalizeWord),

  neighborhood: z.string().trim().min(1).max(255).transform(capitalizeWord),

  number: z.string().trim().max(20).optional(),

  complement: z.string().trim().max(255).transform(capitalizeWord).optional(),

  city: z.string().trim().min(1).max(255).transform(capitalizeWord),

  state: z
    .enum(states, { error: 'Invalid Brazilian state' })
    .transform((value) => value.toUpperCase()),

  postalCode: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ''))
    .refine((value) => value.length === 8, {
      message: 'CEP must contains 8 digits',
    }),
});

export const updateCondominiumDTO = createCondominiumDTO.partial();

export const condominiumIdDTO = z.object({
  condominiumId: z.uuid(),
});

export type CreateCondominiumDTO = z.infer<typeof createCondominiumDTO>;
export type UpdateCondominiumDTO = z.infer<typeof updateCondominiumDTO>;
export type CondominiumIdDTO = z.infer<typeof condominiumIdDTO>;
