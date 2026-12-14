import {z} from 'zod';

export const optionsContractsInputSchema = z.object({
	contract_name: z.string().min(1).describe('Full option contract identifier (e.g., NVDA260311C00155000).'),
	tag: z.string().max(255).optional()
		.describe('User-defined request identifier returned in the response (max 255 characters).'),
});

export type OptionsContractsInput = z.infer<typeof optionsContractsInputSchema>;
