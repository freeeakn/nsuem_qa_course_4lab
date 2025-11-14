import type { DiscountResult } from "../utils/calculateDiscount";

type Props = {
  result: DiscountResult | null;
};

export function ResultDisplay({ result }: Props) {
  if (!result) return null;

  return (
    <div className="mt-10 p-8 bg-linear-to-r from-blue-50 to-indigo-50 rounded-xl shadow-lg text-center">
      {result.error ? (
        <div className="text-red-600">
          <p className="text-2xl font-bold">Ошибка</p>
          <p className="text-lg mt-2">{result.error}</p>
        </div>
      ) : (
        <div>
          <p className="text-4xl font-extrabold text-green-600">
            {result.finalAmount.toFixed(2)} руб.
          </p>
          <p className="text-xl mt-4 text-gray-700">
            Скидка:{" "}
            <span className="font-bold text-2xl text-indigo-600">
              {result.discountPercent}%
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
