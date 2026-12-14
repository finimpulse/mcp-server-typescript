import {z} from 'zod';
import {DOCS_SECTIONS} from '../../http/docs.js';

export const apiDocsInputSchema = z.object({
	endpoint: z.string().optional().describe('Docs page of an endpoint: API path (v1/metrics), docs URL (https://developers.finimpulse.com/v1/metrics/) or a non-endpoint page (intro, sandbox). Omit to list all documented pages.'),
	section: z.enum(DOCS_SECTIONS).optional().default('full').describe('Part of the page to return: units — "Units and Formats" (fraction vs percent, currencies); request — request parameters; response — response fields; full — whole page without code examples.'),
});

export type ApiDocsInput = z.infer<typeof apiDocsInputSchema>;
