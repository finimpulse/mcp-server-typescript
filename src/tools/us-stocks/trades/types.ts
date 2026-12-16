export interface UsStocksTradesItem {
	symbol: string;
	timestamp: string;
	price: number | null;
	size: number | null;
	side: 'buy' | 'sell' | null;
}

export interface UsStocksTradesResponse {
	items_count: number;
	replay_completed: boolean;
	search_after_token: string | null;
	items: UsStocksTradesItem[];
}
