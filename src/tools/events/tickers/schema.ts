import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const eventsTickersInputSchema = z.object({
	event_types: z.array(z.enum(['earnings', 'ipo'])).optional().describe(
		'Event types. Defaults to both earnings and IPOs.'
	),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["symbol", "=", "AAPL"]')
	),
	sort_by: getSortBySchema('start_date_time', 'By default, results are sorted by start_date_time in descending order, then by symbol in alphabetical order.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type EventsTickersInput = z.infer<typeof eventsTickersInputSchema>;
