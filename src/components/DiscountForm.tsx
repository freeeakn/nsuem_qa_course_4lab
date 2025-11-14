import React, { useState } from "react";
import { calculateDiscount } from "../utils/calculateDiscount";
import type { DiscountResult } from "../utils/calculateDiscount";

type DiscountFormProps = {
  /** Коллбэк, вызываемый после расчёта — передаём результат в App */
  onCalculate?: (result: DiscountResult) => void;
};

export function DiscountForm({ onCalculate }: DiscountFormProps) {
  const [amount, setAmount] = useState("");
  const [clientType, setClientType] = useState<"ORDINARY" | "REGULAR" | "VIP">(
    "ORDINARY"
  );
  const [hasPromo, setHasPromo] = useState(false);
  const [promoCode, setPromoCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const numAmount = Number(amount);
    if (isNaN(numAmount)) return;

    const result = calculateDiscount(
      numAmount,
      clientType,
      hasPromo,
      hasPromo ? promoCode : null
    );

    // Передаём результат в родительский компонент (App)
    onCalculate?.(result);
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-8">
        Калькулятор скидок
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Сумма заказа */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Сумма заказа (руб)
          </label>
          <input
            data-testid="amount-input"
            type="number"
            min="1"
            max="500000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        {/* Статус клиента */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Статус клиента
          </label>
          <div className="space-y-2">
            {(["ORDINARY", "REGULAR", "VIP"] as const).map((type) => (
              <label key={type} className="flex items-center">
                <input
                  type="radio"
                  name="clientType"
                  checked={clientType === type}
                  onChange={() => setClientType(type)}
                  className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <span>
                  {type === "ORDINARY" && "Обычный"}
                  {type === "REGULAR" && "Постоянный"}
                  {type === "VIP" && "VIP"}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Промокод */}
        <div>
          <label className="flex items-center">
            <input
              data-testid="has-promo"
              type="checkbox"
              checked={hasPromo}
              onChange={(e) => setHasPromo(e.target.checked)}
              className="mr-3 h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-gray-700">
              Есть промокод
            </span>
          </label>

          {hasPromo && (
            <input
              data-testid="promo-input"
              type="text"
              placeholder="Введите промокод (для обычных — SALE2025)"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="mt-2 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          )}
        </div>

        {/* Кнопка */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Рассчитать скидку
        </button>
      </form>
    </div>
  );
}
