// const money = (n: number) =>
//   (n < 0 ? "-$" : "$") +
//   Math.abs(n).toLocaleString(undefined, {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });

interface Stats {
  total_trades: number;
  buy_count: number;
  sell_count: number;

}

interface StatsGridProps {
  stats: Stats | null;
}

export default function StatsGrid({ stats }: StatsGridProps) {
  if (!stats) return null;

  return (
    <div className="">
      {/* Trades Received */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
        <p className="text-sm font-medium text-gray-500">
          Trades received
        </p>

        <h2 className="mt-2 text-3xl font-bold text-gray-900">
          {stats.total_trades}
        </h2>

        <div className="mt-4 flex items-center gap-4 text-sm">
          <span className="font-medium text-green-600">
            {stats.buy_count} buy
          </span>

          <span className="font-medium text-red-600">
            {stats.sell_count} sell
          </span>
        </div>
      </div>

    </div>
  );
}