"use client";
import { useState } from "react";

/**
 * ScreenerView - Intern-built feature module
 * Accepts data via props. No direct Supabase/API access.
 * The main app passes data down from server components.
 */
export default function ScreenerView({ stocks = [], onFilter }) {
  const [sectorFilter, setSectorFilter] = useState("All");
  const [signalFilter, setSignalFilter] = useState("All");

  const sectors = ["All", "IT", "Banking", "Energy", "Pharma", "Auto"];
  const signals = ["All", "Bullish", "Bearish"];

  const defaultStocks = stocks.length > 0 ? stocks : [
    { symbol: "RELIANCE", price: 2490, change: 1.63, sector: "Energy", signal: "Bullish" },
    { symbol: "TCS", price: 3850, change: -0.42, sector: "IT", signal: "Bearish" },
    { symbol: "HDFCBANK", price: 1680, change: 0.89, sector: "Banking", signal: "Bullish" },
    { symbol: "INFY", price: 1520, change: -1.15, sector: "IT", signal: "Bearish" },
    { symbol: "TATAMOTORS", price: 780, change: 3.20, sector: "Auto", signal: "Bullish" },
  ];

  const filtered = defaultStocks.filter((s) => {
    if (sectorFilter !== "All" && s.sector !== sectorFilter) return false;
    if (signalFilter !== "All" && s.signal !== signalFilter) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">BSE Equity Screener</h2>

      {/* Filters */}
      <div className="flex gap-4 flex-wrap">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Sector</label>
          <select
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            className="border rounded px-3 py-1.5 text-sm bg-white"
          >
            {sectors.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Signal</label>
          <select
            value={signalFilter}
            onChange={(e) => setSignalFilter(e.target.value)}
            className="border rounded px-3 py-1.5 text-sm bg-white"
          >
            {signals.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Symbol</th>
              <th className="px-4 py-2 text-left">Price</th>
              <th className="px-4 py-2 text-left">Change</th>
              <th className="px-4 py-2 text-left">Sector</th>
              <th className="px-4 py-2 text-left">Signal</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((stock) => (
              <tr key={stock.symbol} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2 font-semibold">{stock.symbol}</td>
                <td className="px-4 py-2">₹{stock.price.toLocaleString()}</td>
                <td className={`px-4 py-2 ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {stock.change >= 0 ? "+" : ""}{stock.change}%
                </td>
                <td className="px-4 py-2 text-gray-600">{stock.sector}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    stock.signal === "Bullish"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}>
                    {stock.signal}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-400">Showing {filtered.length} of {defaultStocks.length} stocks</p>
    </div>
  );
}
