"use client";

export default function SignalsPanel({ signals = [], symbol = "RELIANCE" }) {
  const defaultSignals = signals.length > 0 ? signals : [
    { key: "rsi_14", label: "RSI (14)", value: "bullish", type: "technical" },
    { key: "macd_crossover", label: "MACD Crossover", value: "bullish", type: "technical" },
    { key: "bb_squeeze", label: "Bollinger Squeeze", value: "bearish", type: "technical" },
    { key: "vol_spike", label: "Volume Spike", value: "bullish", type: "volume" },
    { key: "double_bottom", label: "Double Bottom", value: "none", type: "chart_pattern" },
    { key: "head_shoulders", label: "Head & Shoulders", value: "bearish", type: "chart_pattern" },
  ];

  const bullishCount = defaultSignals.filter((s) => s.value === "bullish").length;
  const bearishCount = defaultSignals.filter((s) => s.value === "bearish").length;

  const colorMap = {
    bullish: "bg-green-100 text-green-700 border-green-200",
    bearish: "bg-red-100 text-red-700 border-red-200",
    none: "bg-gray-100 text-gray-500 border-gray-200",
  };

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-gray-900">Signals — {symbol}</h3>
        <div className="flex gap-2 text-xs">
          <span className="text-green-600 font-medium">{bullishCount} Bullish</span>
          <span className="text-gray-400">|</span>
          <span className="text-red-600 font-medium">{bearishCount} Bearish</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {defaultSignals.map((sig) => (
          <div
            key={sig.key}
            className={`flex justify-between items-center px-3 py-2 rounded border text-xs ${colorMap[sig.value]}`}
          >
            <span className="font-medium">{sig.label}</span>
            <span className="capitalize">{sig.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
