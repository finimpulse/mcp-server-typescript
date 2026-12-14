import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {DocsNotFoundError, docsPageUrl, fetchDocsIndex, fetchDocsMarkdown, normalizeDocsPath, renderDocsPage, toolLine} from '../../http/docs.js';
import {ApiDocsInput} from './schema.js';

function textResult(text: string, isError = false): CallToolResult {
	return {...(isError && {isError}), content: [{type: 'text', text}]};
}

export async function apiDocsHandler(input: ApiDocsInput): Promise<CallToolResult> {
	try {
		if (!input.endpoint) {
			return textResult(`FinImpulse API documentation pages (pass a page path as "endpoint"):\n\n${await fetchDocsIndex()}`);
		}

		const docsPath = normalizeDocsPath(input.endpoint);
		if (!docsPath) {
			return textResult(`Error: "${input.endpoint}" is not a FinImpulse docs page. Pass an API path such as v1/metrics or a https://developers.finimpulse.com URL.`, true);
		}

		const {path, markdown} = await fetchDocsMarkdown(docsPath);
		const header = [`Source: ${docsPageUrl(path)}`, toolLine(path)].filter(Boolean).join('\n');
		return textResult(`${header}\n\n${renderDocsPage(markdown, input.section ?? 'full')}`);
	} catch (error) {
		if (error instanceof DocsNotFoundError) {
			return textResult(`Error: no docs page found for "${input.endpoint}". Call this tool without "endpoint" to list available pages.`, true);
		}
		return textResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`, true);
	}
}
