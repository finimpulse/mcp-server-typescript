import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {apiDocsInputSchema} from './schema.js';
import {apiDocsHandler} from './handler.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';
import {DOCS_TOOL_NAME} from '../../http/docs.js';

export function registerApiDocsTool(server: McpServer): void {
	server.registerTool(DOCS_TOOL_NAME, { title: 'FinImpulse API docs', description: 'Returns FinImpulse API documentation as Markdown covering field meanings, units, request parameters, coverage and limits. Without endpoint, the index lists each docs page and its MCP tool, if any. Successful responses name the endpoint in a note when its docs page has a units section. Free, with no API quota or token required.', inputSchema: apiDocsInputSchema, annotations: {...readOnlyToolAnnotations, openWorldHint: true} }, (input) => apiDocsHandler(input));
}
