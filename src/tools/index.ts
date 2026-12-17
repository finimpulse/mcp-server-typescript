import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {ApiClient} from '../http/client.js';
import {registerSearchTool} from './search/index.js';
import {registerSearchLiteTool} from './search-lite/index.js';
import {registerHistoriesTool} from './historical/index.js';
import {registerHistoriesCurrenciesTool} from './historical/currencies/index.js';
import {registerSummaryTool} from './summary/index.js';
import {registerSummaryLiteTool} from './summary-lite/index.js';
import {registerProfileTool} from './profile/index.js';
import {registerNewsTool} from './news/index.js';
import {registerMarketPriceTool} from './market-price/index.js';
import {registerUsStocksQuotesTool} from './us-stocks/quotes/index.js';
import {registerUsStocksTradesTool} from './us-stocks/trades/index.js';
import {registerUsStocksOhlcvTool} from './us-stocks/ohlcv/index.js';
import {registerUsStocksOhlcvHistoryTool} from './us-stocks/ohlcv-history/index.js';
import {registerMetricsTool} from './metrics/index.js';
import {registerAnalysisAnalystsTool} from './analysis/analysts/index.js';
import {registerAnalysisEarningsTool} from './analysis/earnings/index.js';
import {registerAnalysisRecommendationsTool} from './analysis/recommendations/index.js';
import {registerAnalysisUpgradesDowngradesTool} from './analysis/upgrades-downgrades/index.js';
import {registerHoldersGeneralTool} from './holders/general/index.js';
import {registerHoldersInstitutionalTool} from './holders/institutional/index.js';
import {registerHoldersMutualFundsTool} from './holders/mutual-funds/index.js';
import {registerHoldersInsidersTool} from './holders/insiders/index.js';
import {registerHoldersInsidersTransactionsTool} from './holders/insiders-transactions/index.js';
import {registerFinancialsIncomeStatementTool} from './financials/income_statement/index.js';
import {registerFinancialsBalanceSheetTool} from './financials/balance_sheet/index.js';
import {registerFinancialsCashFlowTool} from './financials/cash_flow/index.js';
import {registerFinancialsValuationMeasuresTool} from './financials/valuation_measures/index.js';
import {registerStatisticsGeneralTool} from './statistics/general/index.js';
import {registerStatisticsRisksTool} from './statistics/risks/index.js';
import {registerStatisticsAnnualReturnsTool} from './statistics/annual-returns/index.js';
import {registerHoldingsGeneralTool} from './holdings/general/index.js';
import {registerHoldingsTopHoldingsTool} from './holdings/top-holdings/index.js';
import {registerHoldingsHistoryTool} from './holdings/history/index.js';
import {registerHoldingsHistoryDatesTool} from './holdings/history-dates/index.js';
import {registerEventsTickersTool} from './events/tickers/index.js';
import {registerMacroEconomicsTool} from './macro-economics/index.js';
import {registerMarketCalendarsTool} from './market/calendars/index.js';
import {registerMarketIndexTool} from './market/index/index.js';
import {registerSecFilingsEventsTool} from './sec-filings/events/index.js';
import {registerSecFilingsInsiderTransactionsTool} from './sec-filings/insider-transactions/index.js';
import {registerSecFilingsCikTool} from './sec-filings/cik/index.js';
import {registerSecFilingsCurrentReportsTool} from './sec-filings/current-reports/index.js';
import {registerSecFilingsInstitutionalHoldingsTool} from './sec-filings/institutional-holdings/index.js';
import {registerSecFilingsRevenueSegmentsTool} from './sec-filings/revenue-segments/index.js';
import {registerSecFilingsBeneficialOwnershipTool} from './sec-filings/beneficial-ownership/index.js';
import {registerApiDocsTool} from './docs/index.js';

// Directory listings (e.g. the Claude Connectors Directory) show annotations.title, not the top-level title.
function copyTitleToAnnotations(server: McpServer): void {
	const register = server.registerTool.bind(server) as (...args: unknown[]) => unknown;
	server.registerTool = ((name: string, config: {title?: string; annotations?: object}, callback: unknown) => register(
		name,
		{...config, annotations: {title: config.title, ...config.annotations}},
		callback,
	)) as McpServer['registerTool'];
}

export function registerAllTools(server: McpServer, client: ApiClient): void {
	copyTitleToAnnotations(server);
	registerSearchTool(server, client);
	registerSearchLiteTool(server, client);
	registerHistoriesTool(server, client);
	registerHistoriesCurrenciesTool(server, client);
	registerSummaryTool(server, client);
	registerSummaryLiteTool(server, client);
	registerProfileTool(server, client);
	registerNewsTool(server, client);
	registerMarketPriceTool(server, client);
	registerUsStocksQuotesTool(server, client);
	registerUsStocksTradesTool(server, client);
	registerUsStocksOhlcvTool(server, client);
	registerUsStocksOhlcvHistoryTool(server, client);
	registerMetricsTool(server, client);
	registerAnalysisAnalystsTool(server, client);
	registerAnalysisEarningsTool(server, client);
	registerAnalysisRecommendationsTool(server, client);
	registerAnalysisUpgradesDowngradesTool(server, client);
	registerHoldersGeneralTool(server, client);
	registerHoldersInstitutionalTool(server, client);
	registerHoldersMutualFundsTool(server, client);
	registerHoldersInsidersTool(server, client);
	registerHoldersInsidersTransactionsTool(server, client);
	registerFinancialsIncomeStatementTool(server, client);
	registerFinancialsBalanceSheetTool(server, client);
	registerFinancialsCashFlowTool(server, client);
	registerFinancialsValuationMeasuresTool(server, client);
	registerStatisticsGeneralTool(server, client);
	registerStatisticsRisksTool(server, client);
	registerStatisticsAnnualReturnsTool(server, client);
	registerHoldingsGeneralTool(server, client);
	registerHoldingsTopHoldingsTool(server, client);
	registerHoldingsHistoryDatesTool(server, client);
	registerHoldingsHistoryTool(server, client);
	registerEventsTickersTool(server, client);
	registerMacroEconomicsTool(server, client);
	registerMarketCalendarsTool(server, client);
	registerMarketIndexTool(server, client);
	registerSecFilingsEventsTool(server, client);
	registerSecFilingsInsiderTransactionsTool(server, client);
	registerSecFilingsCikTool(server, client);
	registerSecFilingsCurrentReportsTool(server, client);
	registerSecFilingsInstitutionalHoldingsTool(server, client);
	registerSecFilingsRevenueSegmentsTool(server, client);
	registerSecFilingsBeneficialOwnershipTool(server, client);
	registerApiDocsTool(server);
}
