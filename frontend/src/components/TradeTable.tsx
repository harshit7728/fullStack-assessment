function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function TradesTable({ trades }) {
  return (
    // "w-full h-full rounded-xl bg-white shadow overflow-hidden"
    <div className="rounded-xl bg-white  w-full h-full shadow-md border border-gray-200 overflow-hidden  ">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">
          Trade Log
        </h2>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          {trades.length} total
        </span>
      </div>

      {trades.length === 0 ? (
        <div className="p-10 text-center text-gray-500">
          No trades yet — send one from the panel, or POST to{" "}
          <code className="rounded bg-gray-100 px-2 py-1 text-red-600">
            /webhook
          </code>
          .
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full h-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Symbol
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Side
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Qty
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Value
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 ">
              {trades.map((t:any) => (
                <tr
                  key={t.id}
                //   className={`transition-colors duration-700 ${
                //     highlightIds.has(t.id)
                //       ? "bg-yellow-100 animate-pulse"
                //       : "hover:bg-gray-50"
                //   }`}
                >
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {formatTime(t.created_at)}
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-900">
                    {t.symbol}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        t.side === "BUY"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {t.side}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {t.quantity}
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {t.price.toFixed(2)}
                  </td>

                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {t.value.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}