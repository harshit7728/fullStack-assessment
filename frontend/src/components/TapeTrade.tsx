export default function TickerTape({ trades }) {
  const recent = trades.slice(0, 15);

  if (!recent.length) {
    return (
      <div className="flex h-12 items-center rounded-lg bg-slate-900">
        <div className="bg-red-600 px-4 py-3 text-sm font-bold text-white">
          LIVE
        </div>
        <div className="px-4 text-slate-400">
          Waiting for trade alerts...
        </div>
      </div>
    );
  }

  // Duplicate items for seamless looping
  const items = [...recent, ...recent];

  return (
    <div className="flex items-center overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
      <div className="z-10 bg-red-600 px-4 py-3 font-bold text-white">
        LIVE
      </div>

      <div className="relative flex-1 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
          {items.map((trade, index) => (
            <div
              key={`${trade.id}-${index}`}
              className={`mx-3 flex shrink-0 items-center gap-3 rounded-full px-4 py-2 text-sm font-medium ${
                trade.side === "BUY"
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              <span className="font-bold">{trade.symbol}</span>

              <span>
                {trade.side === "BUY" ? "▲ BUY" : "▼ SELL"}
              </span>

              <span className="text-white">
                {trade.quantity} @ ${trade.price.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}