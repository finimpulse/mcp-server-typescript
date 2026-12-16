export interface UsStocksOhlcvHistoryItem {
	symbol: string;
	timestamp: string;
	open: number | null;
	high: number | null;
	low: number | null;
	close: number | null;
	volume: number | null;
}

export interface UsStocksOhlcvHistoryResponse {
	items_count: number;
	replay_completed: boolean;
	search_after_token: string | null;
	items: UsStocksOhlcvHistoryItem[];
}
