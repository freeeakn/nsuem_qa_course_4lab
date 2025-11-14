import { useState } from "react";
import { DiscountForm } from "./components/DiscountForm";
import { ResultDisplay } from "./components/ResultDisplay";
import type { DiscountResult } from "./utils/calculateDiscount";

function App() {
  const [result, setResult] = useState<DiscountResult | null>(null);
  return (
    <div className="min-h-screen bg-gray-100">
      <DiscountForm onCalculate={setResult} />
      <ResultDisplay result={result} />
    </div>
  );
}

export default App;
