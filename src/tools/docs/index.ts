import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {apiDocsInputSchema} from './schema.js';
import {apiDocsHandler} from './handler.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';
import {DOCS_TOOL_NAME} from '../../http/docs.js';

export function registerApiDocsTool(server: McpServer): void {
	server.registerTool(DOCS_TOOL_NAME, { title: 'FinImpulse API docs', description: 'Returns FinImpulse API documentation from developers.finimpulse.com as markdown: field meanings, units (fraction vs percent, currencies), request parameters, coverage and limits. Units differ between endpoints, so call this before interpreting percentages, ratios or growth values from another tool; responses with such values name the endpoint to pass. Call without endpoint to list all documented pages with the MCP tool of each page, including endpoints that have no tool. Free: does not use API quota or a token.', inputSchema: apiDocsInputSchema, annotations: {...readOnlyToolAnnotations, openWorldHint: true} }, (input) => apiDocsHandler(input));
}
