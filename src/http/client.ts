import {FinImpulseFullResponse} from '../types/finimpulse.js';
import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {version} from '../utils/version.js';
import {docsPathFromApiPath, requestNote, unitsNote} from './docs.js';


export class ApiClient {

	private API_BASE = 'https://api.finimpulse.com';
	
	private USER_AGENT = `FinImpulse-MCP-TypeScript-SDK/${version}`;
	private TOKEN_SETTINGS_URL = 'https://app.finimpulse.com/developer/settings';
	private REQUEST_TIMEOUT_MS = 30_000;
	constructor(private readonly token: string) {}
	
	/** docsPath: docs page for the units and request notes; pass it when the URL carries a path parameter ('/v1/market-price/AAPL'). */
	async request<T>(url: string, method: string = 'POST', body?: any, forceFull: boolean = false, docsPath: string = docsPathFromApiPath(url)): Promise<CallToolResult> {
		const headers: HeadersInit = {
			"User-Agent": this.USER_AGENT,
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: 'Bearer ' + this.token
		};
		// if(!defaultGlobalToolConfig.fullResponse && !forceFull){
		// 	url += '.ai';
		// }
		const bodyStr = body ? JSON.stringify(body) : undefined;
		try {
			const response = await fetch(this.API_BASE + url, {
				method,
				headers,
				body: bodyStr,
				signal: AbortSignal.timeout(this.REQUEST_TIMEOUT_MS)
			});
			if (response.status === 401) {
				return this.formatUnauthorizedResponse();
			}
			if (!response.ok) {
				const error = await this.readErrorBody(response);
				if (url === '/v1/news' && response.status === 404 && error?.status_code === 40400) {
					return {content: [{type: "text", text: `No news found for ${body.symbol} with the given filters.`}]};
				}
				return this.formatHttpErrorResponse(response.status, error, docsPath);
			}
			return this.validateAndFormatResponse<T>(await response.json() as FinImpulseFullResponse<T>, docsPath)
		} catch (error) {
			console.error("Error making request:", error);
			return this.formatErrorResponse(error);
		}
	}
	
	private validateAndFormatResponse<T>(response: FinImpulseFullResponse<T>, docsPath: string): CallToolResult{
		// console.error(JSON.stringify(response));
		// if (defaultGlobalToolConfig.fullResponse || this.supportOnlyFullResponse()) {
		// 	let data = response as DataForSEOFullResponse;
		// 	this.validateResponseFull(data);
		// 	let result = data.tasks[0].result;
		// 	return this.formatResponse(result);
		// }
		if (response.status_code / 100 !== 200) {
			return this.withRequestNote(this.formatErrorResponse(new Error(`API Error: ${response.status_message} (Code: ${response.status_code})`)), response.status_code, docsPath);
		}
		return this.formatResponse(response, docsPath);
	}

	/** Validation errors (40000 Validation failed, 40001 Invalid JSON body) point to the request section of the docs page. */
	private withRequestNote(result: CallToolResult, statusCode: number | undefined, docsPath: string): CallToolResult {
		if (statusCode !== 40000 && statusCode !== 40001) return result;
		return {...result, content: [...result.content, {type: "text", text: requestNote(docsPath)}]};
	}
	
	private formatResponse<T>(data: FinImpulseFullResponse<T>, docsPath: string): CallToolResult {
		const note = unitsNote(docsPath);
		// const fieldConfig = FieldConfigurationManager.getInstance();
		// if (fieldConfig.hasConfiguration()) {
		// 	const toolName = this.getName();
		// 	if (fieldConfig.isToolConfigured(toolName)) {
		// 		const fields = fieldConfig.getFieldsForTool(toolName);
		// 		if (fields && fields.length > 0) {
		// 			data = filterFields(data, parseFieldPaths(fields));
		// 		}
		// 	}
		// }
		return {
			content: [
				{
					type: "text",
					text: JSON.stringify(data),
				},
				...(note ? [{type: "text" as const, text: note}] : []),
			],
		};
	}
	
	private async readErrorBody(response: Response): Promise<Partial<FinImpulseFullResponse<unknown>> | null> {
		try {
			return await response.json() as Partial<FinImpulseFullResponse<unknown>>;
		} catch {
			return null;
		}
	}

	private formatHttpErrorResponse(httpStatus: number, body: Partial<FinImpulseFullResponse<unknown>> | null, docsPath: string): CallToolResult {
		const code = body?.status_code ? ` (Code: ${body.status_code})` : '';
		const message = body?.status_message ? `: ${body.status_message}` : '.';
		return this.withRequestNote({
			isError: true,
			content: [
				{
					type: "text",
					text: `Error: FinImpulse API returned HTTP ${httpStatus}${code}${message}`,
				},
			],
		}, body?.status_code, docsPath);
	}

	private formatErrorResponse(error: unknown): CallToolResult {
		return {
			isError: true,
			content: [
				{
					type: "text",
					text: `Error: ${this.formatError(error)}`,
				},
			],
		};
	}
	
	private formatUnauthorizedResponse(): CallToolResult {
		const message = this.token
			? 'FinImpulse API rejected the API token (401 Unauthorized). The token is invalid or revoked.'
			: 'FinImpulse API token is missing (401 Unauthorized).';
		return {
			isError: true,
			content: [
				{
					type: "text",
					text: `Error: ${message} For a local server, set a valid API_TOKEN environment variable in the MCP client config and restart the server. Get a token at ${this.TOKEN_SETTINGS_URL}. For the hosted server (https://mcp.finimpulse.com/mcp), reconnect it to sign in again.`,
				},
			],
		};
	}
	
	formatError(error: unknown): string {
		return error instanceof Error ? error.message : 'Unknown error';
	}
}
