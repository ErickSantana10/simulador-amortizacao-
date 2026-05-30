import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import BackgroundEffects from "../components/BackgroundEffects";
import ChartCard from "../components/ChartCard";
import CustomTooltip from "../components/CustomTooltip";
import Field from "../components/Field";
import MetricCard from "../components/MetricCard";
import ProgressBar from "../components/ProgressBar";
import { formatCurrency, formatNumber } from "../utils/formatters";

export default function Home({
  financedAmount,
  setFinancedAmount,
  downPayment,
  setDownPayment,
  monthlyPayment,
  setMonthlyPayment,
  extraMonthlyPayment,
  setExtraMonthlyPayment,
  remainingInstallments,
  setRemainingInstallments,
  monthlyRatePercent,
  setMonthlyRatePercent,
  result,
  validationMessage,
  fillExample,
  originalPayoffDate,
  acceleratedPayoffDate,
  balanceComparisonData,
  interestComparisonData,
  scenarioTotalsData,
  numericValues,
}) {
  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <BackgroundEffects />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <div className="text-sm font-semibold tracking-[0.2em] text-slate-300">
          SIMULADOR-AMORTIZACAO
        </div>
        <nav className="flex items-center gap-3">
          <Link
            to="/"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
          >
            Simulador
          </Link>
          <Link
            to="/login"
            className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-100 transition hover:bg-blue-500/20"
          >
            Entrar
          </Link>
        </nav>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-8 sm:px-6 lg:px-8">
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <div className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-100">
              Simulador de amortização com parcelas mensais
            </div>

            <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Veja quanto você pode{" "}
              <span className="bg-gradient-to-r from-blue-300 to-emerald-300 bg-clip-text text-transparent">
                economizar pagando um extra por mês
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
              O cálculo considera entrada, valor financiado, parcela atual, parcelas restantes,
              taxa mensal e um valor extra recorrente.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <MetricCard
                title="Saldo devedor estimado"
                value={formatCurrency(result.currentBalance)}
                helper="Estimado pela parcela, taxa e prazo restantes."
                tone="primary"
              />
              <MetricCard
                title="Economia de juros"
                value={formatCurrency(result.interestSaved)}
                helper="Diferença entre os dois cenários."
                tone="success"
              />
              <MetricCard
                title="Meses reduzidos"
                value={`${result.monthsSaved} meses`}
                helper="Quanto antes o contrato pode acabar."
                tone="warning"
              />
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
              Resumo rápido
            </div>

            <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-sm text-slate-400">Sem extra mensal</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight">
                {formatCurrency(result.original.totalPaidWithEntry)}
              </div>
              <div className="mt-2 text-sm leading-6 text-slate-300">
                Quitação estimada em <strong>{originalPayoffDate}</strong> com{" "}
                {result.original.months} parcelas restantes.
              </div>
            </div>

            <div className="mt-4 rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-6">
              <div className="text-sm text-emerald-100/80">Com extra mensal</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight text-white">
                {formatCurrency(result.accelerated.totalPaidWithEntry)}
              </div>
              <div className="mt-2 text-sm leading-6 text-emerald-50/90">
                Quitação estimada em <strong>{acceleratedPayoffDate}</strong> com{" "}
                {result.accelerated.months} meses.
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
                  <span>Redução de prazo</span>
                  <span>{formatNumber(result.payoffReductionPercent)}%</span>
                </div>
                <ProgressBar value={result.payoffReductionPercent} />
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
                  <span>Percentual economizado</span>
                  <span>{formatNumber(result.savingsPercent)}%</span>
                </div>
                <ProgressBar value={result.savingsPercent} />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold tracking-tight">Dados da simulação</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Informe entrada, valor financiado, parcela atual, quantas faltam, taxa mensal e o
                valor extra que pretende pagar por mês.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Valor financiado"
                value={financedAmount}
                onChange={(event) => setFinancedAmount(event.target.value)}
                placeholder="Ex.: 40000,00"
                hint="Valor efetivamente financiado no contrato."
              />
              <Field
                label="Entrada"
                value={downPayment}
                onChange={(event) => setDownPayment(event.target.value)}
                placeholder="Ex.: 5000,00"
                hint="Valor pago de entrada."
              />
              <Field
                label="Parcela mensal atual"
                value={monthlyPayment}
                onChange={(event) => setMonthlyPayment(event.target.value)}
                placeholder="Ex.: 1450,00"
                hint="Valor normal da parcela."
              />
              <Field
                label="Valor extra por mês"
                value={extraMonthlyPayment}
                onChange={(event) => setExtraMonthlyPayment(event.target.value)}
                placeholder="Ex.: 300,00"
                hint="Valor adicional pago todo mês."
              />
              <Field
                label="Parcelas restantes"
                value={remainingInstallments}
                onChange={(event) => setRemainingInstallments(event.target.value)}
                placeholder="Ex.: 48"
                hint="Quantidade de parcelas que faltam."
              />
              <Field
                label="Taxa de juros mensal"
                value={monthlyRatePercent}
                onChange={(event) => setMonthlyRatePercent(event.target.value)}
                placeholder="Ex.: 2,10"
                suffix="% a.m."
                hint="Use a taxa real do contrato."
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={fillExample}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Usar exemplo
              </button>
            </div>

            {validationMessage ? (
              <div className="mt-4 rounded-3xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm leading-6 text-rose-100">
                {validationMessage}
              </div>
            ) : null}
          </div>

          <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-6 flex flex-col gap-2">
              <h2 className="text-2xl font-semibold tracking-tight">Resultado detalhado</h2>
              <p className="text-sm leading-6 text-slate-400">
                Comparação entre pagar só a parcela e pagar a parcela com extra mensal.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard
                title="Parcela total com extra"
                value={formatCurrency(
                  numericValues.monthlyPayment + numericValues.extraMonthlyPayment,
                )}
                helper="Valor mensal no cenário acelerado."
              />
              <MetricCard
                title="Taxa equivalente anual"
                value={`${formatNumber(result.effectiveAnnualRatePercent)}% a.a.`}
                helper="Calculada a partir da taxa mensal."
              />
              <MetricCard
                title="Total do contrato com entrada"
                value={formatCurrency(result.totalContractWithEntry)}
                helper="Entrada + custo total estimado sem amortização extra."
              />
              <MetricCard
                title="Economia total estimada"
                value={formatCurrency(result.totalSaved)}
                helper="Diferença do total pago sem extra contra o total pago com extra."
              />
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <ChartCard
            title="Evolução do saldo devedor"
            subtitle="Compare como o saldo cai em cada cenário."
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={balanceComparisonData}>
                <defs>
                  <linearGradient id="saldoAtual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.04} />
                  </linearGradient>
                  <linearGradient id="saldoComExtra" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `R$ ${Math.round(value / 1000)}k`}
                />
                <Tooltip
                  content={<CustomTooltip labelPrefix="Mês " />}
                  cursor={{ fill: "rgba(96,165,250,0.08)" }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="saldoAtual"
                  stroke="#60a5fa"
                  fill="url(#saldoAtual)"
                  name="Saldo sem extra"
                  strokeWidth={3}
                />
                <Area
                  type="monotone"
                  dataKey="saldoComExtra"
                  stroke="#34d399"
                  fill="url(#saldoComExtra)"
                  name="Saldo com extra"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Juros acumulados"
            subtitle="O extra mensal reduz a curva de juros."
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={interestComparisonData}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `R$ ${Math.round(value / 1000)}k`}
                />
                <Tooltip
                  content={<CustomTooltip labelPrefix="Mês " />}
                  cursor={{ stroke: "rgba(96,165,250,0.18)", strokeWidth: 1 }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="jurosAtual"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={false}
                  name="Juros sem extra"
                />
                <Line
                  type="monotone"
                  dataKey="jurosComExtra"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={false}
                  name="Juros com extra"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </section>

        <section>
          <ChartCard
            title="Comparativo final"
            subtitle="Total pago e juros em cada cenário."
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scenarioTotalsData}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `R$ ${Math.round(value / 1000)}k`}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "rgba(96,165,250,0.08)" }}
                />
                <Legend />
                <Bar
                  dataKey="totalPago"
                  fill="#60a5fa"
                  radius={[10, 10, 0, 0]}
                  name="Total pago"
                  activeBar={<Rectangle fill="#7cb2f5" stroke="none" />}
                />
                <Bar
                  dataKey="juros"
                  fill="#34d399"
                  radius={[10, 10, 0, 0]}
                  name="Juros"
                  activeBar={<Rectangle fill="#4ade80" stroke="none" />}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </section>
      </main>
    </div>
  );
}