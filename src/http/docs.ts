import {version} from '../utils/version.js';
import {TOOL_DOCS_PAGES, toolDocsPage} from './docs-pages.js';

/**
 * Reads the public FinImpulse API docs (developers.finimpulse.com) at runtime.
 * Every docs page has a markdown twin at `<page>.md/`; the site index is `llms.txt`.
 *
 * fetchDocsPage('v1/metrics', 'units') → the "Units and Formats" section of the Metrics page.
 */

export const DOCS_BASE_URL = 'https://developers.finimpulse.com';
export const DOCS_TOOL_NAME = 'get_api_docs';

export const DOCS_SECTIONS = ['full', 'units', 'request', 'response'] as const;
export type DocsSection = (typeof DOCS_SECTIONS)[number];

// Pages with a path parameter ('v1/market-price/{symbol}') title the request section "Request".
const SECTION_HEADINGS: Record<Exclude<DocsSection, 'full'>, string[]> = {
	units: ['Units and Formats'],
	request: ['Request Parameters', 'Request'],
	response: ['Response'],
};
// Site navigation blocks at the end of each page; links only, no API facts.
const NAVIGATION_HEADINGS = ['Related APIs', 'Build with this API', 'Related Resources'];

const USER_AGENT = `FinImpulse-MCP-TypeScript-SDK/${version}`;
const FETCH_TIMEOUT_MS = 15_000;
// Short TTL: docs edits reach the hosted server within the hour without a redeploy.
const CACHE_TTL_MS = 60 * 60 * 1000;
// The site has under 100 pages; the bound only matters when 404 paths are cached.
const CACHE_MAX_SIZE = 500;
const DOCS_PATH_PATTERN = /^[a-z0-9][a-z0-9_\-/]*$/;

// content null = the site returned 404; cached too, so repeated unknown paths do not reach the site.
const cache = new Map<string, {content: string | null; expiresAt: number}>();

export class DocsNotFoundError extends Error {}

/** 'https://developers.finimpulse.com/v1/metrics/', '/v1/metrics.md', 'v1/metrics' → 'v1/metrics'. null for other hosts or unsafe paths. */
export function normalizeDocsPath(input: string): string | null {
	let path = input.trim().replace(/^https?:\/\/developers\.finimpulse\.com/i, '');
	if (/^[a-z]+:\/\//i.test(path)) return null;
	path = path.split(/[?#]/)[0].replace(/\.md\/?$/i, '').replace(/^\/+|\/+$/g, '').toLowerCase();
	if (!path || path.includes('..') || !DOCS_PATH_PATTERN.test(path)) return null;
	return path;
}

/** API request path → docs page path: '/v1/metrics' → 'v1/metrics'. */
export function docsPathFromApiPath(apiPath: string): string {
	return apiPath.split('?')[0].replace(/^\/+|\/+$/g, '');
}

export function docsPageUrl(docsPath: string): string {
	return `${DOCS_BASE_URL}/${docsPath}/`;
}

/** Note for responses of pages with a "Units and Formats" section, so agents check units instead of guessing. null for other pages. */
export function unitsNote(docsPath: string): string | null {
	if (!toolDocsPage(docsPath)?.units) return null;
	return `Units differ between FinImpulse endpoints (for example, a dividend yield is a fraction in one endpoint and a percent in another). `
		+ `Before stating percentages, ratios or growth values from this response, call ${DOCS_TOOL_NAME} with {"endpoint": "${docsPath}", "section": "units"}. `
		+ `Docs: ${docsPageUrl(docsPath)}#units-and-formats`;
}

/** Note for responses where the API rejected the request parameters. */
export function requestNote(docsPath: string): string {
	return `To check the valid parameters and values, call ${DOCS_TOOL_NAME} with {"endpoint": "${docsPath}", "section": "request"}. `
		+ `Docs: ${docsPageUrl(docsPath)}`;
}

/** Header line naming the MCP tool of a docs page, so the agent knows how to call what it reads. */
export function toolLine(docsPath: string): string | null {
	const page = toolDocsPage(docsPath);
	if (page) return `MCP tool: ${page.tool}`;
	return docsPath.startsWith('v1/') ? 'MCP tool: none (this endpoint is not available in this MCP server)' : null;
}

async function fetchText(url: string): Promise<string> {
	const cached = cache.get(url);
	if (cached && cached.expiresAt > Date.now()) {
		if (cached.content === null) throw new DocsNotFoundError(url);
		return cached.content;
	}

	const response = await fetch(url, {
		headers: {'User-Agent': USER_AGENT, Accept: 'text/markdown, text/plain'},
		signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
	});
	if (response.status === 404) {
		cacheText(url, null);
		throw new DocsNotFoundError(url);
	}
	if (!response.ok) throw new Error(`Docs site returned HTTP ${response.status} for ${url}`);

	const content = await response.text();
	cacheText(url, content);
	return content;
}

function cacheText(url: string, content: string | null): void {
	cache.delete(url);
	if (cache.size >= CACHE_MAX_SIZE) {
		const oldestKey = cache.keys().next().value;
		if (oldestKey !== undefined) cache.delete(oldestKey);
	}
	cache.set(url, {content, expiresAt: Date.now() + CACHE_TTL_MS});
}

/**
 * Tries the path as given, then with 'v1/' prepended ('metrics' → 'v1/metrics'),
 * then without the last segment (path parameter: 'v1/market-price/AAPL' → 'v1/market-price').
 */
function candidatePaths(docsPath: string): string[] {
	const candidates = [docsPath];
	if (!docsPath.startsWith('v1/')) candidates.push(`v1/${docsPath}`);
	const parent = docsPath.slice(0, docsPath.lastIndexOf('/'));
	if (parent && parent !== 'v1') candidates.push(parent);
	return candidates;
}

export async function fetchDocsMarkdown(docsPath: string): Promise<{path: string; markdown: string}> {
	for (const path of candidatePaths(docsPath)) {
		try {
			return {path, markdown: await fetchText(`${DOCS_BASE_URL}/${path}.md/`)};
		} catch (error) {
			if (!(error instanceof DocsNotFoundError)) throw error;
		}
	}
	throw new DocsNotFoundError(docsPath);
}

/** Docs pages from llms.txt, split into pages with an MCP tool and the rest. Category pages without a description are dropped. */
export async function fetchDocsIndex(): Promise<string> {
	const pages = new Map<string, {title: string; description: string}>();
	for (const line of (await fetchText(`${DOCS_BASE_URL}/llms.txt`)).split('\n')) {
		const match = line.match(/^- \[([^\]]+)\]\(([^)]+)\):\s*(.+)$/);
		const path = match && normalizeDocsPath(match[2]);
		if (match && path) pages.set(path, {title: match[1], description: match[3]});
	}

	const withTool = TOOL_DOCS_PAGES.map(({tool, path, units}) =>
		`- ${tool} → ${path}${units ? ' *' : ''}${pages.has(path) ? ` — ${pages.get(path)!.title}` : ''}`);
	const withoutTool = [...pages]
		.filter(([path]) => !toolDocsPage(path))
		.map(([path, {title, description}]) => `- ${path} — ${title}: ${description}`);

	return [
		'Pages with an MCP tool (tool → "endpoint" value; * = has a "Units and Formats" section):',
		...withTool,
		'',
		'Pages without an MCP tool (guides, and endpoints this MCP server cannot call):',
		...withoutTool,
	].join('\n');
}

function decodeEntities(text: string): string {
	return text
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#0?39;/g, '\'');
}

function stripCodeBlocks(markdown: string): string {
	return markdown
		.replace(/```[\s\S]*?```/g, '')
		.replace(/^#{2,4} Example (Request|Response)\s*$/gm, '')
		.replace(/\n{3,}/g, '\n\n');
}

/** Level-2 section by heading text (first match of `headings`), up to the next level-1/2 heading. */
export function extractSection(markdown: string, ...headings: string[]): string | null {
	const lines = markdown.split('\n');
	const wanted = headings.map(heading => heading.toLowerCase());
	const start = lines.findIndex(line => /^## /.test(line) && wanted.includes(line.slice(3).trim().toLowerCase()));
	if (start === -1) return null;
	const end = lines.findIndex((line, i) => i > start && /^#{1,2} /.test(line));
	return lines.slice(start, end === -1 ? undefined : end).join('\n').trim();
}

function removeSections(markdown: string, headings: string[]): string {
	return headings.reduce((text, heading) => {
		const section = extractSection(text, heading);
		return section ? text.replace(section, '') : text;
	}, markdown);
}

export function renderDocsPage(markdown: string, section: DocsSection): string {
	const page = stripCodeBlocks(decodeEntities(markdown));
	if (section === 'full') {
		return removeSections(page, NAVIGATION_HEADINGS).replace(/\n{3,}/g, '\n\n').trim();
	}

	const found = extractSection(page, ...SECTION_HEADINGS[section]);
	if (found) return found;

	// Units are documented per page, and only some pages have the section: fall back to field descriptions.
	const note = `This page has no "${SECTION_HEADINGS[section][0]}" section.`;
	const response = section === 'units' && extractSection(page, ...SECTION_HEADINGS.response);
	return response
		? `${note} Units, if stated, are in the field descriptions below.\n\n${response}`
		: `${note} Full page:\n\n${renderDocsPage(markdown, 'full')}`;
}
