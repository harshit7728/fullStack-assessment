import { useState } from "react";
import { sendTrade } from "../api";

const initialForm = {
  symbol: "",
  side: "BUY",
  quantity: "",
  price: "",
};

export default function TradeForm({onSent}) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e:any) {
    e.preventDefault();
    setError("");

    if (!form.symbol.trim())
      return setError("Enter a symbol.");

    if (!form.quantity || Number(form.quantity) <= 0)
      return setError("Quantity must be greater than 0.");

    if (!form.price || Number(form.price) <= 0)
      return setError("Price must be greater than 0.");

    setSubmitting(true);

    try {
      const trade = await sendTrade({
        symbol: form.symbol.trim().toUpperCase(),
        side: form.side,
        quantity: Number(form.quantity),
        price: Number(form.price),
      });
      console.log(trade);

      onSent?.();
      setForm((f) => ({ ...initialForm, side: f.side }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-xl bg-white shadow-lg border border-gray-200">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Send a Trade
        </h2>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 p-6"
      >
        {/* Symbol */}
        <div>
          <label
            htmlFor="symbol"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Symbol
          </label>

          <input
            id="symbol"
            type="text"
            placeholder="AAPL"
            autoComplete="off"
            value={form.symbol}
            onChange={(e) => update("symbol", e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Side */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Side
          </label>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => update("side", "BUY")}
              className={`rounded-lg py-2 font-semibold transition ${
                form.side === "BUY"
                  ? "bg-green-600 text-white shadow"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              BUY
            </button>

            <button
              type="button"
              onClick={() => update("side", "SELL")}
              className={`rounded-lg py-2 font-semibold transition ${
                form.side === "SELL"
                  ? "bg-red-600 text-white shadow"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              SELL
            </button>
          </div>
        </div>

        {/* Quantity */}
        <div>
          <label
            htmlFor="quantity"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Quantity
          </label>

          <input
            id="quantity"
            type="number"
            min="0"
            step="any"
            placeholder="10"
            value={form.quantity}
            onChange={(e) => update("quantity", e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Price */}
        <div>
          <label
            htmlFor="price"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Price
          </label>

          <input
            id="price"
            type="number"
            min="0"
            step="any"
            placeholder="210.50"
            value={form.price}
            onChange={(e) => update("price", e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send Trade"}
        </button>

        {/* Hint
        <p className="text-center text-sm text-gray-500">
          Posts to{" "}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-gray-700">
            /webhook
          </code>{" "}
          — the same endpoint any external alert source would call.
        </p> */}
      </form>
    </div>
  );
}

