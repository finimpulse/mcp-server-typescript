export interface SecFilingsInstitutionalHoldingsSubsidiary {
	row_num: number;
	shares: number;
	value_usd: number;
	shares_principal_amount_type: 'SH' | 'PRN';
	investment_discretion: 'SOLE' | 'DFND' | 'OTR';
	voting_authority_sole: number;
	voting_authority_shared: number;
	voting_authority_none: number;
	other_managers: (string | number)[];
}

export interface SecFilingsInstitutionalHoldingsItem {
	name_of_issuer: string;
	cusip: string;
	title_of_class: string;
	shares: number;
	value_usd: number;
	put_call: 'PUT' | 'CALL' | null;
	reported_price: number | null;
	filing_date: string;
	subsidiaries: SecFilingsInstitutionalHoldingsSubsidiary[];
}

export interface SecFilingsInstitutionalHoldingsResponse {
	// Filing metadata
	filer_cik: string;
	filer_name: string | null;
	symbol: string | null;
	accession_number: string | null;
	form: string | null;
	report_period: string | null;
	filing_url: string | null;

	total_count: number;
	items_count: number;
	items: SecFilingsInstitutionalHoldingsItem[];
}
