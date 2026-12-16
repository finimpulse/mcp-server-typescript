export interface SecFilingsCikItem {
	cik: string;
	name: string;
	symbols: string[];
	sec_filings_url: string;
}

export interface SecFilingsCikResponse {
	total_count: number;
	items_count: number;
	items: SecFilingsCikItem[];
}
