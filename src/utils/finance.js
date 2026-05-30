export function calculateOutstandingBalance(payment, monthlyRate, remainingInstallments) {
  if (remainingInstallments <= 0 || payment <= 0) return 0;
  if (monthlyRate <= 0) return payment * remainingInstallments;

  return payment * ((1 - Math.pow(1 + monthlyRate, -remainingInstallments)) / monthlyRate);
}

export function buildAmortizationSchedule({
  startingBalance,
  basePayment,
  extraPayment,
  monthlyRate,
  maxInstallments,
}) {
  const schedule = [];
  let month = 0;
  let balance = Math.max(0, startingBalance);
  let totalInterest = 0;
  let totalPaid = 0;

  while (balance > 0.01 && month < maxInstallments + 600) {
    month += 1;

    const interest = balance * monthlyRate;
    const scheduledPayment = Math.max(0, basePayment + extraPayment);
    const effectivePayment = Math.min(balance + interest, scheduledPayment);
    const principal = Math.max(0, effectivePayment - interest);
    const endingBalance = Math.max(0, balance + interest - effectivePayment);

    totalInterest += interest;
    totalPaid += effectivePayment;

    schedule.push({
      month,
      startingBalance: balance,
      interest,
      payment: effectivePayment,
      principal,
      endingBalance,
    });

    if (effectivePayment <= interest) {
      return {
        schedule,
        totalInterest,
        totalPaid,
        months: month,
        finished: false,
        reason: "A parcela informada não cobre os juros do período.",
      };
    }

    balance = endingBalance;
  }

  return {
    schedule,
    totalInterest,
    totalPaid,
    months: schedule.length,
    finished: balance <= 0.01,
    reason: balance > 0.01 ? "O saldo não foi quitado dentro do limite da simulação." : "",
  };
}

export function calculateScenario({
  financedAmount,
  downPayment,
  monthlyPayment,
  extraMonthlyPayment,
  remainingInstallments,
  monthlyRatePercent,
}) {
  const safeFinancedAmount = Math.max(0, financedAmount);
  const safeDownPayment = Math.max(0, downPayment);
  const safePayment = Math.max(0, monthlyPayment);
  const safeExtra = Math.max(0, extraMonthlyPayment);
  const safeInstallments = Math.max(0, Math.floor(remainingInstallments));
  const monthlyRate = Math.max(0, monthlyRatePercent) / 100;

  const currentBalance = calculateOutstandingBalance(
    safePayment,
    monthlyRate,
    safeInstallments,
  );

  const original = buildAmortizationSchedule({
    startingBalance: currentBalance,
    basePayment: safePayment,
    extraPayment: 0,
    monthlyRate,
    maxInstallments: safeInstallments,
  });

  const accelerated = buildAmortizationSchedule({
    startingBalance: currentBalance,
    basePayment: safePayment,
    extraPayment: safeExtra,
    monthlyRate,
    maxInstallments: safeInstallments,
  });

  const totalOriginalWithEntry = original.totalPaid + safeDownPayment;
  const totalAcceleratedWithEntry = accelerated.totalPaid + safeDownPayment;
  const totalContractAmount = safeFinancedAmount + original.totalInterest;
  const totalContractWithEntry = totalContractAmount + safeDownPayment;
  const interestSaved = Math.max(0, original.totalInterest - accelerated.totalInterest);
  const totalSaved = Math.max(0, totalOriginalWithEntry - totalAcceleratedWithEntry);
  const monthsSaved = Math.max(0, original.months - accelerated.months);
  const payoffReductionPercent = original.months > 0 ? (monthsSaved / original.months) * 100 : 0;
  const savingsPercent = totalOriginalWithEntry > 0 ? (totalSaved / totalOriginalWithEntry) * 100 : 0;
  const effectiveAnnualRatePercent = (Math.pow(1 + monthlyRate, 12) - 1) * 100;

  return {
    currentBalance,
    totalContractAmount,
    totalContractWithEntry,
    original: {
      ...original,
      totalPaidWithEntry: totalOriginalWithEntry,
    },
    accelerated: {
      ...accelerated,
      totalPaidWithEntry: totalAcceleratedWithEntry,
    },
    interestSaved,
    totalSaved,
    monthsSaved,
    payoffReductionPercent,
    savingsPercent,
    effectiveAnnualRatePercent,
  };
}

export function getPayoffDate(months) {
  const date = new Date();
  date.setMonth(date.getMonth() + months);
  return new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(date);
}