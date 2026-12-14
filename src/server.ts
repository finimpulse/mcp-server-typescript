import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {version} from './utils/version.js';
import {registerAllTools} from './tools/index.js';
import {ApiClient} from './http/client.js';
import {DOCS_TOOL_NAME} from './http/docs.js';

const INSTRUCTIONS = `FinImpulse financial market data: stocks, ETFs, mutual funds, indices, currencies, macro and SEC filings. `
	+ `Units differ between endpoints (the same field can be a fraction in one endpoint and a percent in another). `
	+ `Before interpreting percentages, ratios or growth values, call ${DOCS_TOOL_NAME} with the endpoint named in the tool response and section "units". `
	+ `Call ${DOCS_TOOL_NAME} without an endpoint for the list of docs pages and the tool that calls each one.`;

export function createServer(apiToken: string): McpServer {
	const server = new McpServer({ name: 'finimpulse', version }, { instructions: INSTRUCTIONS });
	const client = new ApiClient(apiToken);
	registerAllTools(server, client);
	return server;
}
