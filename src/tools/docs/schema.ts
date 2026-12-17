import {z} from 'zod';
import {DOCS_SECTIONS} from '../../http/docs.js';

export const apiDocsInputSchema = z.object({
	endpoint: z.string().optional().describe('Docs path (v1/metrics), URL (https://developers.finimpulse.com/v1/metrics/) or guide (intro, sandbox). Defaults to the page index.'),
	section: z.enum(DOCS_SECTIONS).optional().default('full').describe('Page section for units and formats, request parameters or response fields. The full page excludes code examples.'),
});

export type ApiDocsInput = z.infer<typeof apiDocsInputSchema>;
