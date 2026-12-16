export interface SecFilingsCurrentReportsItemSection {
	item: string;
	title: string;
	text: string;
}

export interface SecFilingsCurrentReportsExhibit {
	number: string;
	description: string;
}

export interface SecFilingsCurrentReportsResponse {
	// Filing metadata
	cik: string;
	symbol: string;
	accession_number: string;
	form: string;
	filing_date: string;
	report_date: string | null;
	primary_document: string;
	primary_doc_description: string | null;
	filing_url: string;

	// Report fields
	items: string[];
	item_sections: SecFilingsCurrentReportsItemSection[];
	exhibits: SecFilingsCurrentReportsExhibit[];
}
