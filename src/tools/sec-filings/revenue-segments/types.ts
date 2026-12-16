export interface SecFilingsRevenueSegmentsItem {
	start_date: string;
	end_date: string;
	fiscal_year: number;
	fiscal_period: 'FY' | 'Q1' | 'Q2' | 'Q3' | 'Q4' | null;
	period: 'annual' | 'quarterly' | 'ytd';
	currency: string;
	measure: 'revenue' | 'operating_income';
	category: 'product' | 'segment' | 'geography';
	member: string;
	label: string;
	value: number;
}

export interface SecFilingsRevenueSegmentsResponse {
	// Filing metadata
	symbol: string | null;
	cik: string | null;
	accession_number: string;
	form: string | null;
	is_amendment: boolean;
	filing_date: string | null;
	report_period: string | null;
	filing_url: string | null;

	total_count: number;
	items_count: number;
	items: SecFilingsRevenueSegmentsItem[];
}
