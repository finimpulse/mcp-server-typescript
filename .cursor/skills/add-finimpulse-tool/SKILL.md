---
name: add-finimpulse-tool
description: Implements a FinImpulse API endpoint as an MCP tool (4-file pattern in src/tools), registers it, adds a Vitest integration test, and refreshes manifest.json. Also used to update an existing tool after its API doc changed. Use when adding a new tool, implementing a missing endpoint, or writing/fixing tests for a tool. Reads specs from the sync-finimpulse-api-docs skill; run that skill first if api-docs/ is stale or empty.
---

# Add FinImpulse Tool

## Step 0: Read the spec

Specs live in `.cursor/skills/sync-finimpulse-api-docs/api-docs/<slug>.md` (`/v1/analysis/analysts/` → `v1-analysis-analysts.md`). Missing endpoints are listed in `api-docs/manifest.json` → `missing`.

From the spec take: the `endpoint:` line in the frontmatter (method + path), **Asset Type Compatibility**, **Request Parameters**, **Response** fields and the example response.

If the spec is ambiguous (unclear required params, response shape differs from the example, endpoint overlaps an existing tool), ask the user before implementing.

## Step 1: Placement and names

| API path | Folder | Tool name |
|---|---|---|
| `v1/<name>` | `src/tools/<name>/` | `get_<name>` |
| `v1/<group>/<name>` | `src/tools/<group>/<name>/` | `get_<group>_<name>` |
| `v1/<group>/<a>/<b>` | `src/tools/<group>/<a>-<b>/` | `get_<group>_<a>_<b>` |

Hyphens in the tool name become `_` (`upgrades-downgrades` → `get_analysis_upgrades_downgrades`). Import depth to `http/client.js`: `../../` for one level, `../../../` for two.

| Thing | Convention | Example |
|---|---|---|
| Input schema / type | `<camel>InputSchema` / `<Pascal>Input` | `analysisAnalystsInputSchema` / `AnalysisAnalystsInput` |
| Response / row type | `<Pascal>Response` / `<Pascal>Item` | `AnalysisAnalystsResponse` / `AnalysisAnalystsItem` |
| Handler | `<camel>Handler` | `analysisAnalystsHandler` |
| Register function | `register<Pascal>Tool` | `registerAnalysisAnalystsTool` |

Copy the closest existing tool as a starting point: `src/tools/analysis/analysts/` (POST list with filters/sort), `src/tools/market-price/` (GET with path param).

## Step 2: The four files

**`schema.ts`** — Zod input schema.
- Field names match the API JSON keys exactly (snake_case); every field has `.describe()`.
- Fixed allowed values → `z.enum([...])` (arrays → `z.array(z.enum([...]))`), never `z.string()`.
- Dates → `.regex(/^\d{4}-\d{2}-\d{2}$/)`.
- List endpoints include `limit` / `offset`; add `filters` (`getFilterExpression()` from `utils/filters.js`), `sort_by`, `tag` only if the spec lists them.
- `limit` gets the maximum the API validates: `.int().min(1).max(1000)` (the API answers `40000 The limit field must be between 1 and 1000.` above it). Many spec pages omit the maximum — check with a live token (`limit: 1001`), not the sandbox: sandbox ignores `limit` and returns a fixed dummy list. Put the default and maximum in `.describe()` only when the spec or a live check confirms them, as `'<what it limits>. Default: <n>, maximum: 1000.'`, where `<n>` is the value the tool actually sends: its own `.default(...)` if it has one, otherwise the API default.
- Some list tools set `.default(10)` to keep responses small, although the API default is 100; the agent passes a larger `limit` when it needs more. When updating a tool, never remove or change an existing `.default(...)` because the docs state another API default: keep it and mention the difference in the report.

**`types.ts`** — response interfaces from the spec's Response section. If the spec type and a real response differ (e.g. the spec says `number`, the API returns `"8.01,9.01"`), follow the response and report the docs error to the user. `| null` when the docs mark a field nullable or it does not apply to every asset type. Group fields with comments matching the doc sections (`// Identity`, `// Performance`). No `any`; unknown shapes → `Record<string, unknown>`.

**`handler.ts`** — one call, URL exactly as in the spec:

```typescript
export async function analysisAnalystsHandler(input: AnalysisAnalystsInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<AnalysisAnalystsResponse>('/v1/analysis/analysts', 'POST', input);
}
```

Path params (`{symbol}`) go into the URL with `encodeURIComponent`; for POST send the remaining fields as the body (`const {symbol, ...body} = input;`). Keep the literal `/v1/...` prefix in the call — the sync script detects coverage from it.

`ApiClient` adds docs notes to responses (see "Units and field meanings" below). It derives the docs page from the URL, so with a path param pass the page path as the 5th argument:

```typescript
return client.request<MarketPriceResponse>(`/v1/market-price/${encodeURIComponent(input.symbol)}`, 'GET', undefined, false, 'v1/market-price');
```

**`index.ts`** — registration with `title` and annotations (Claude and ChatGPT directories reject tools without them):

```typescript
server.registerTool(
	'get_analysis_analysts',
	{
		title: 'Analyst coverage, ratings & price targets',
		description: '…',
		inputSchema: analysisAnalystsInputSchema,
		annotations: readOnlyToolAnnotations, // from config/tool-annotations.js
	},
	(input) => analysisAnalystsHandler(input, client),
);
```

- `title` — short human name shown in Claude / ChatGPT instead of the tool name. Take the endpoint `label` from `GET /api/playground/settings` (the Playground catalog), without a "— FinImpulse" suffix.
- `annotations` — `readOnlyToolAnnotations` (all three hints set explicitly: `readOnlyHint: true`, `destructiveHint: false`, `openWorldHint: false`). Every current endpoint only reads data.

The description is read by a model in a chat, not by a visitor of the docs site. It says: what data is returned; asset-type coverage only if it differs by type (e.g. "for ETFs and mutual funds returns an empty result"); when to use it, including related tools to call first (e.g. "Use get_holdings_history_dates to discover valid dates"). The spec text is written for the docs site, so rewrite these parts instead of copying them:

| Spec wording | Why it does not fit | Write instead |
|---|---|---|
| "For a comprehensive field set use the /v1/summary endpoint" | the model sees tool names, not REST paths | "use get_summary" |
| "Use to populate the Balance Sheet section", "Upgrades & Downgrades table" | refers to FinImpulse UI blocks that do not exist in a chat | the question the tool answers: "Use for historical balance sheet data in solvency analysis" |
| "the most comprehensive single-call snapshot in FinImpulse", "powers … AI-assisted search scenarios" | superlatives and site-marketing context; OpenAI plugin guidelines 6.1: "Avoid misleading, overly promotional, or comparative language" | what it combines and when to pick it: "Use it for a general overview of a ticker instead of calling several tools" |

Register in `src/tools/index.ts`: add the import and the `register...Tool(server, client)` call next to its group.

Add the tool to `TOOL_DOCS_PAGES` in `src/http/docs-pages.ts`: `{tool: 'get_<name>', path: 'v1/<path>'}`, plus `units: true` if the docs page has a `## Units and Formats` section (`no_units_section` in the manifest does not list it). A test fails if a registered tool is missing there.

### Units and field meanings

Units and field semantics (fraction vs percent, ratio, currency, inverse values for funds) come from the docs at runtime, not from the tool code:

- `get_api_docs` (`src/tools/docs/`, `src/http/docs.ts`) is our own tool with no docs page and no `/v1` call, so the manifest does not list it. It fetches `<page>.md/` from developers.finimpulse.com and cuts the `## Units and Formats`, `## Request Parameters` or `## Response` section.
- `ApiClient` adds the note `call get_api_docs with {"endpoint": "v1/<path>", "section": "units"}` as a second content block of a successful response, only for pages marked `units: true` in `TOOL_DOCS_PAGES`. Validation errors (status 40000, 40001) get a note with `"section": "request"`. Handlers do nothing for either.
- `get_api_docs` shows the tool of each page from `TOOL_DOCS_PAGES`: in the page list and as `MCP tool: <name>` under the page source.
- Do not copy units, the "Units and Formats" text or per-field glossaries into `description`, `.describe()` or `types.ts` comments. They go stale when the docs change; the docs tool always reads the current page.
- No `outputSchema`: a strict response schema turns any backend change into a tool error.
- A change of units text in the docs needs no code change. Only request parameters (`schema.ts`), the response shape (`types.ts`) and the `units` flag in `TOOL_DOCS_PAGES` follow the docs.

## Step 3: Test

Tests call handlers directly with a real `ApiClient`. They run against the **Sandbox** token (dummy data, same structure, no charges); `tests/setup.ts` loads `.env`, so `npm test` works if `SANDBOX_API_TOKEN` is set there. Never read `.env`.

Add a `describe` block to the group's file (see the table in `tests/README.md`); for a new group create `tests/tools/<group>.test.ts` and add a row to that table. Follow the file's existing pattern:

```typescript
describe('get_analysis_analysts', () => {
	let client: ApiClient;
	beforeAll(() => {
		if (!TOKEN) throw new Error('SANDBOX_API_TOKEN or API_TOKEN env var is required');
		client = new ApiClient(TOKEN);
	});

	it('returns data for AAPL', async () => {
		const result = await analysisAnalystsHandler({ symbol: 'AAPL', limit: 3 }, client);
		assertSuccess((result.content[0] as { text: string }).text);
	});
});
```

Assert on `result.content[0]` (the JSON). Pages with units also return the docs note in `content[1]`; do not assert the content length.

Args: only required fields plus `limit: 3` on lists. `AAPL` for stocks, `SPY` for ETF/fund-only endpoints (`holdings/*`). If a required arg must come from another endpoint, fetch it first in the test (see `get_holdings_history` in `tests/tools/holdings.test.ts`).

## Step 4: Verify and refresh the manifest

```bash
npm run build
npx vitest run tests/tools/<group>.test.ts tests/tools/docs.test.ts
python3 .cursor/skills/sync-finimpulse-api-docs/scripts/sync_docs.py --no-fetch
```

The endpoint must disappear from `missing` in `manifest.json`, and `docs_pages_missing`, `units_note_missing`, `units_note_stale` must be 0. `docs.test.ts` needs no token: it checks that every registered tool is in `TOOL_DOCS_PAGES`.

If the test fails because no token is configured, tell the user instead of skipping the test. If the API answers `40400 Not found` (HTTP 404), the endpoint is documented but not deployed yet: stop and report it to the user; do not change the test to pass.

## Updating an existing tool

When a spec changed (see the sync skill, Step 2): update `schema.ts` / `types.ts` / the description to match, keep the tool name stable, then run Step 4. Check a changed field type against a real response (sandbox) before changing it; the docs are sometimes wrong. If the page gained or lost a `## Units and Formats` section, set or remove `units: true` in `TOOL_DOCS_PAGES`.
