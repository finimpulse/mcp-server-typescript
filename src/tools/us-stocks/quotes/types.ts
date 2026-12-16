export interface UsStocksQuotesItem {
	symbol: string;
	timestamp: string;
	bid_price: number | null;
	bid_size: number | null;
	ask_price: number | null;
	ask_size: number | null;
}

export interface UsStocksQuotesResponse {
	items_count: number;
	replay_completed: boolean;
	search_after_token: string | null;
	items: UsStocksQuotesItem[];
}
