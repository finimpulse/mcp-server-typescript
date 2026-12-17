import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../utils/filters.js';

export const macroEconomicsInputSchema = z.object({
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["country_iso3", "=", "CHE"]') + ' Filterable fields include country_iso3 (ISO 3166-1 alpha-3) and year.'
	),
	sort_by: getSortBySchema('year'),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type MacroEconomicsInput = z.infer<typeof macroEconomicsInputSchema>;
