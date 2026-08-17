"use client";

import { useState } from "react";

type PayoutFrequency =
  | "Quarterly"
  | "Half Yearly"
  | "Yearly"
  | "At Maturity";

export default function FixedDepositCalculator() {
  const [depositAmount, setDepositAmount] = useState(100000);
  const [rateOfReturn, setRateOfReturn] = useState(7);
  const [payoutFrequency, setPayoutFrequency] =
    useState<PayoutFrequency>("Quarterly");
  const [timePeriod, setTimePeriod] = useState(5);

  const calculateFD = () => {
    const p = depositAmount;
    const r = rateOfReturn / 100;
    const t = timePeriod;

    let compoundingFrequency = 4;

    if (payoutFrequency === "Half Yearly") {
      compoundingFrequency = 2;
    }

    if (payoutFrequency === "Yearly") {
      compoundingFrequency = 1;
    }

    if (payoutFrequency === "At Maturity") {
      compoundingFrequency = 4;
    }

    const maturityAmount =
      p *
      Math.pow(
        1 + r / compoundingFrequency,
        compoundingFrequency * t
      );

    const totalInterest = maturityAmount - p;

    return {
      maturityAmount: Math.round(maturityAmount),
      totalInterest: Math.round(totalInterest),
    };
  };

  const { maturityAmount, totalInterest } = calculateFD();

  const formatINR = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const graphYears = () => {
    if (timePeriod <= 5) {
      return Array.from(
        { length: timePeriod },
        (_, index) => index + 1
      );
    }

    return [
      1,
      Math.round(timePeriod * 0.25),
      Math.round(timePeriod * 0.5),
      Math.round(timePeriod * 0.75),
      timePeriod,
    ];
  };

  const displayYears = graphYears();

  return (
    <main className="min-h-screen bg-[#e2ddd5] p-4 md:p-8 lg:p-12 flex items-center justify-center">
      <div className="w-full max-w-[1200px] overflow-hidden rounded-[28px] bg-[#eae5dd] shadow-2xl grid grid-cols-1 lg:grid-cols-2">

        <section className="p-8 md:p-10 lg:p-12">

          <div className="mb-10">
            <h1 className="text-2xl md:text-3xl font-semibold text-[#5f5a55]">
              FD Calculator
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Estimates how much your fixed deposit investment will grow over time.
            </p>
          </div>

          <div className="mb-9">
            <div className="flex items-center justify-between mb-4">
              <label className="text-base font-medium text-gray-600">
                Deposit Amount (₹)
              </label>

              <div className="min-w-[80px] rounded-full bg-[#dedbd6] px-5 py-2 text-center text-sm font-semibold text-gray-500 shadow-sm">
                {depositAmount.toLocaleString("en-IN")}
              </div>
            </div>

            <input
              type="range"
              min="10000"
              max="5000000"
              step="10000"
              value={depositAmount}
              onChange={(e) =>
                setDepositAmount(Number(e.target.value))
              }
              className="w-full"
            />

            <div className="mt-3 flex justify-between text-xs text-gray-500">
              <span>10000</span>
              <span>2445000</span>
              <span>5000000</span>
            </div>
          </div>

          <div className="mb-9">
            <div className="flex items-center justify-between mb-4">
              <label className="text-base font-medium text-gray-600">
                Rate Of Return (%)
              </label>

              <div className="min-w-[55px] rounded-full bg-[#dedbd6] px-5 py-2 text-center text-sm font-semibold text-gray-500 shadow-sm">
                {rateOfReturn}
              </div>
            </div>

            <input
              type="range"
              min="5"
              max="30"
              step="0.5"
              value={rateOfReturn}
              onChange={(e) =>
                setRateOfReturn(Number(e.target.value))
              }
              className="w-full"
            />

            <div className="mt-3 flex justify-between text-xs text-gray-500">
              <span>5%</span>
              <span>17.5%</span>
              <span>30%</span>
            </div>
          </div>

          <div className="mb-9">
            <div className="mb-4">
              <h3 className="text-base font-medium text-gray-600">
                Interest Payout
              </h3>

              <p className="text-[10px] text-emerald-700">
                Cumulative Rate Of Return is 7.19%
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  "Quarterly",
                  "Half Yearly",
                  "Yearly",
                  "At Maturity",
                ] as PayoutFrequency[]
              ).map((frequency) => (
                <button
                  key={frequency}
                  onClick={() =>
                    setPayoutFrequency(frequency)
                  }
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    payoutFrequency === frequency
                      ? "bg-[#8c7a6b] text-white shadow-md"
                      : "bg-[#dedbd6] text-gray-500 hover:bg-[#d0cac0]"
                  }`}
                >
                  {frequency}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-9">
            <div className="flex items-center justify-between mb-4">
              <label className="text-base font-medium text-gray-600">
                Time Period (Years)
              </label>

              <div className="min-w-[55px] rounded-full bg-[#dedbd6] px-5 py-2 text-center text-sm font-semibold text-gray-500 shadow-sm">
                {timePeriod}
              </div>
            </div>

            <input
              type="range"
              min="1"
              max="50"
              value={timePeriod}
              onChange={(e) =>
                setTimePeriod(Number(e.target.value))
              }
              className="w-full"
            />

            <div className="mt-3 flex justify-between text-xs text-gray-500">
              <span>1</span>
              <span>25</span>
              <span>50</span>
            </div>
          </div>

          <button className="rounded-full bg-[#a98d74] px-7 py-3 text-xs font-semibold text-white shadow-md transition hover:scale-105 hover:bg-[#8c715b]">
            Calculate
          </button>
        </section>

        <section className="bg-[#cdb294] p-6 md:p-8 lg:p-10">

          <div className="mb-6 grid grid-cols-2 border-b border-white/20 pb-6">
            <div>
              <p className="mb-2 text-xs text-white/70">
                Maturity Amount
              </p>

              <h2 className="text-2xl font-bold text-white">
                {formatINR(maturityAmount)}
              </h2>
            </div>

            <div>
              <p className="mb-2 text-xs text-white/70">
                Interest Earned
              </p>

              <h2 className="text-2xl font-bold text-white">
                {formatINR(totalInterest)}
              </h2>
            </div>
          </div>

          {/* GRAPH */}
          <div className="rounded-2xl bg-[#f1efed] p-5 md:p-6 shadow-sm">
            <div className="mb-5 flex gap-4 text-[10px] text-gray-500">
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 bg-[#8c715b]" />
                Selected Year
              </div>

              <div className="flex items-center gap-1">
                <span className="h-2 w-2 bg-[#cdb294]" />
                Other Years
              </div>
            </div>

            <div className="flex h-[160px] items-end justify-between gap-4 border-b border-gray-200 px-4">

              {displayYears.map((year, index) => {
                const isSelected = year === timePeriod;

                const height =
                  25 +
                  ((index + 1) / displayYears.length) * 100;

                return (
                  <div
                    key={year}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div
                      className={`w-full max-w-[60px] rounded-t-lg transition-all duration-300 ${
                        isSelected
                          ? "bg-[#8c715b]"
                          : "bg-[#d6c0aa]"
                      }`}
                      style={{
                        height: `${height}px`,
                      }}
                    />

                    <span className="text-xs text-gray-500">
                      {year}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">

            {/* CARD 1 */}
            <div className="relative min-h-[150px] rounded-2xl bg-[#765b44] p-5 text-white shadow-lg transition hover:-translate-y-1">
              <span className="rounded-md bg-[#f0a62e] px-2 py-1 text-[9px] font-bold text-white">
                Personalised
              </span>

              <div className="mt-3">
                <h3 className="max-w-[200px] text-lg font-medium leading-6">
                  Check Suitable Products For Your Investment
                </h3>

                <p className="mt-2 text-[10px] text-white/70">
                  Exclusively For You
                </p>
              </div>

              <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-sm">
                ↗
              </div>
            </div>

            <div className="relative min-h-[150px] rounded-2xl bg-[#4d4d4d] p-5 text-white shadow-lg transition hover:-translate-y-1">
              <h3 className="max-w-[210px] text-lg font-medium leading-6">
                Need Help Finding Right Product?
              </h3>

              <p className="mt-6 text-[10px] text-white/70">
                Get Guidance From Wealth Manager
              </p>

              <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-sm">
                ↗
              </div>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}