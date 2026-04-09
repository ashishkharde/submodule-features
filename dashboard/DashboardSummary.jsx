"use client";

export default function DashboardSummary({ stats }) {
  const defaultStats = stats || {
    totalStocks: 4200,
    bullishToday: 1850,
    bearishToday: 1120,
    neutralToday: 1230,
    topGainer: { symbol: "TATAMOTORS", change: 3.20 },
    topLoser: { symbol: "INFY", change: -1.15 },
    marketStatus: "Open",
  };

  const cards = [
    { label: "Market Status", value: defaultStats.marketStatus, color: "text-blue-600" },
    { label: "Total Stocks", value: defaultStats.totalStocks.toLocaleString(), color: "text-gray-900" },
    { label: "Bullish", value: defaultStats.bullishToday.toLocaleString(), color: "text-green-600" },
    { label: "Bearish", value: defaultStats.bearishToday.toLocaleString(), color: "text-red-600" },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Market Overview</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {cards.map((card) => (
          <div key={card.label} className="border rounded-lg p-3 bg-white shadow-sm">
            <p className="text-xs text-gray-500">{card.label}</p>
            <p className={`text-lg font-bold ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-4">
        <div className="border rounded-lg p-3 bg-white shadow-sm flex-1">
          <p className="text-xs text-gray-500">Top Gainer</p>
          <p className="font-bold text-green-600">
            {defaultStats.topGainer.symbol} +{defaultStats.topGainer.change}%
          </p>
        </div>
        <div className="border rounded-lg p-3 bg-white shadow-sm flex-1">
          <p className="text-xs text-gray-500">Top Loser</p>
          <p className="font-bold text-red-600">
            {defaultStats.topLoser.symbol} {defaultStats.topLoser.change}%
          </p>
        </div>
      </div>
    </div>
  );
}
