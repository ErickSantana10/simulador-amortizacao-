import React, { useMemo, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import { parsePtBrNumber } from "./utils/formatters";
import { calculateScenario, getPayoffDate } from "./utils/finance";

export default function App() {
  const [financedAmount, setFinancedAmount] = useState("40000,00");
  const [downPayment, setDownPayment] = useState("5000,00");
  const [monthlyPayment, setMonthlyPayment] = useState("1450,00");
  const [extraMonthlyPayment, setExtraMonthlyPayment] = useState("300,00");
  const [remainingInstallments, setRemainingInstallments] = useState("48");
  const [monthlyRatePercent, setMonthlyRatePercent] = useState("2,10");

  const numericValues = useMemo(
    () => ({
      financedAmount: parsePtBrNumber(financedAmount),
      downPayment: parsePtBrNumber(downPayment),
      monthlyPayment: parsePtBrNumber(monthlyPayment),
      extraMonthlyPayment: parsePtBrNumber(extraMonthlyPayment),
      remainingInstallments: parsePtBrNumber(remainingInstallments),
      monthlyRatePercent: parsePtBrNumber(monthlyRatePercent),
    }),
    [
      financedAmount,
      downPayment,
      monthlyPayment,
      extraMonthlyPayment,
      remainingInstallments,
      monthlyRatePercent,
    ],
  );

  const result = useMemo(() => calculateScenario(numericValues), [numericValues]);

  const validationMessage = useMemo(() => {
    if (numericValues.financedAmount < 0) return "Informe um valor financiado válido.";
    if (numericValues.downPayment < 0) return "Informe uma entrada válida.";
    if (numericValues.monthlyPayment <= 0) return "Informe uma parcela mensal válida.";
    if (numericValues.remainingInstallments <= 0) return "Informe quantas parcelas ainda faltam.";
    if (result.original.reason) return result.original.reason;
    if (result.accelerated.reason) return result.accelerated.reason;
    return "";
  }, [numericValues, result]);

  function fillExample() {
    setFinancedAmount("40000,00");
    setDownPayment("5000,00");
    setMonthlyPayment("1450,00");
    setExtraMonthlyPayment("300,00");
    setRemainingInstallments("48");
    setMonthlyRatePercent("2,10");
  }

  const originalPayoffDate = getPayoffDate(result.original.months);
  const acceleratedPayoffDate = getPayoffDate(result.accelerated.months);

  const balanceComparisonData = useMemo(() => {
    const maxMonths = Math.max(result.original.schedule.length, result.accelerated.schedule.length);

    return Array.from({ length: maxMonths }, (_, index) => {
      const originalRow = result.original.schedule[index];
      const acceleratedRow = result.accelerated.schedule[index];

      return {
        month: index + 1,
        saldoAtual: originalRow ? Number(originalRow.endingBalance.toFixed(2)) : 0,
        saldoComExtra: acceleratedRow ? Number(acceleratedRow.endingBalance.toFixed(2)) : 0,
      };
    });
  }, [result]);

  const interestComparisonData = useMemo(() => {
    const maxMonths = Math.max(result.original.schedule.length, result.accelerated.schedule.length);
    let cumulativeOriginal = 0;
    let cumulativeAccelerated = 0;

    return Array.from({ length: maxMonths }, (_, index) => {
      const originalRow = result.original.schedule[index];
      const acceleratedRow = result.accelerated.schedule[index];

      cumulativeOriginal += originalRow ? originalRow.interest : 0;
      cumulativeAccelerated += acceleratedRow ? acceleratedRow.interest : 0;

      return {
        month: index + 1,
        jurosAtual: Number(cumulativeOriginal.toFixed(2)),
        jurosComExtra: Number(cumulativeAccelerated.toFixed(2)),
      };
    });
  }, [result]);

  const scenarioTotalsData = useMemo(
    () => [
      {
        name: "Sem extra",
        totalPago: Number(result.original.totalPaidWithEntry.toFixed(2)),
        juros: Number(result.original.totalInterest.toFixed(2)),
      },
      {
        name: "Com extra",
        totalPago: Number(result.accelerated.totalPaidWithEntry.toFixed(2)),
        juros: Number(result.accelerated.totalInterest.toFixed(2)),
      },
    ],
    [result],
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            financedAmount={financedAmount}
            setFinancedAmount={setFinancedAmount}
            downPayment={downPayment}
            setDownPayment={setDownPayment}
            monthlyPayment={monthlyPayment}
            setMonthlyPayment={setMonthlyPayment}
            extraMonthlyPayment={extraMonthlyPayment}
            setExtraMonthlyPayment={setExtraMonthlyPayment}
            remainingInstallments={remainingInstallments}
            setRemainingInstallments={setRemainingInstallments}
            monthlyRatePercent={monthlyRatePercent}
            setMonthlyRatePercent={setMonthlyRatePercent}
            result={result}
            validationMessage={validationMessage}
            fillExample={fillExample}
            originalPayoffDate={originalPayoffDate}
            acceleratedPayoffDate={acceleratedPayoffDate}
            balanceComparisonData={balanceComparisonData}
            interestComparisonData={interestComparisonData}
            scenarioTotalsData={scenarioTotalsData}
            numericValues={numericValues}
          />
        }
      />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}