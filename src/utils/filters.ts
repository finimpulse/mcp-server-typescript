import {defaultGlobalToolConfig} from '../config/global.tool.js';
import {z} from 'zod';

export function getFilterExpression(): z.ZodType<any> {
	if (defaultGlobalToolConfig.simpleFilter) {
		// Permissive filter schema for LLM tool compatibility (e.g., OpenAI/ChatGPT).
		// If you modify this behavior, re-verify compatibility with OpenAI tools.
		return z.any();
	}
	return z.array(z.union([z.array(z.union([z.string(), z.number(), z.boolean()])).length(3), z.enum(["and", "or"]), z.array(z.unknown()).length(3), z.union([z.string(), z.number(), z.unknown()]), z.any()])).max(3);
}

export function getFilterDescription(example: string): string {
	return 'A condition is [field, operator, value]. Groups take [A, "and", B] or [A, "or", B]. Logical "not" is supported. '
		+ 'Scalar fields only. All support =, <> and in (list). Numbers and dates also support >, >=, <, <=. Dates compare as returned text. '
		+ 'Case-sensitive strings support like and not_like (% wildcard required), contains, not_contains, startswith and endswith. '
		+ `Example: ${example}.`;
}

const sortDirection = z.boolean().describe('True for descending, false for ascending.');

export function getSortBySchema(selectorExample: string, defaultOrder?: string) {
	return z.array(
		z.object({
			selector: z.string().describe(`Sort field (e.g., ${selectorExample}).`),
			desc: sortDirection,
		}),
	).optional().describe(
		'One or more {selector, desc} objects in priority order.' + (defaultOrder ? ' ' + defaultOrder : '')
	);
}

export const dateSortBySchema = z.array(
	z.object({
		selector: z.enum(['date']).describe('Only date is supported.'),
		desc: sortDirection,
	}),
).optional().describe('Date order, descending by default. Example: [{"selector": "date", "desc": false}]');
