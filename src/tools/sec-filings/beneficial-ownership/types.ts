export interface SecFilingsBeneficialOwnershipItem {
	reporting_person_name: string;
	reporting_person_cik: string | null;
	type_of_reporting_person: string | null;
	citizenship_or_place_of_organization: string | null;
	is_amendment: boolean;
	amendment_number: number | null;
	previous_accession_number: string | null;
	event_date: string | null;
	sole_voting_power: number | null;
	shared_voting_power: number | null;
	sole_dispositive_power: number | null;
	shared_dispositive_power: number | null;
	aggregate_amount_beneficially_owned: number | null;
	percent_of_class: number | null;
	purpose_of_transaction: string | null;
	rule_filed_under: string | null;
}

export interface SecFilingsBeneficialOwnershipResponse {
	// Filing metadata
	symbol: string | null;
	cik: string | null;
	accession_number: string | null;
	form: string | null;
	filing_date: string | null;
	issuer_name: string | null;
	issuer_cusip: string | null;
	security_class_title: string | null;
	filer_cik: string | null;
	filing_url: string | null;

	total_count: number;
	items_count: number;
	items: SecFilingsBeneficialOwnershipItem[];
}
