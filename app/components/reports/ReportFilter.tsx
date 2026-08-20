"use client";

import {
  CalendarDays,
  BarChart3,
  TrendingUp,
  Check,
  Sparkles,
} from "lucide-react";

interface ReportFilterProps {
  selectedPeriod: "weekly" | "monthly" | "yearly";
  onPeriodChange: (
    period: "weekly" | "monthly" | "yearly"
  ) => void;
}

export default function ReportFilter({
  selectedPeriod,
  onPeriodChange,
}: ReportFilterProps) {
  const filters = [
    {
      label: "Weekly",
      value: "weekly" as const,
      description: "Last 7 days",
      icon: CalendarDays,
    },
    {
      label: "Monthly",
      value: "monthly" as const,
      description: "Current month",
      icon: BarChart3,
    },
    {
      label: "Yearly",
      value: "yearly" as const,
      description: "Last 12 months",
      icon: TrendingUp,
    },
  ];

  const currentFilter = filters.find(
    (filter) => filter.value === selectedPeriod
  );

  return (
    <div className="w-full">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

        {/* Left */}

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37] text-[#0B1026] shadow-lg shadow-[#D4AF37]/10">
            <BarChart3 size={21} />
          </div>

          <div>

            <div className="flex items-center gap-2">

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                Analytics
              </p>

              <Sparkles
                size={12}
                className="text-[#D4AF37]"
              />

            </div>

            <h2 className="mt-1 text-xl font-bold text-white">
              Expense Report
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Select a period to analyze your spending.
            </p>

          </div>

        </div>

        {/* Current View */}

        <div className="hidden items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#151D35] px-4 py-3 sm:flex">

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/10">
            <Check
              size={16}
              className="text-[#D4AF37]"
            />
          </div>

          <div>

            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Current View
            </p>

            <p className="mt-0.5 text-sm font-bold capitalize text-[#D4AF37]">
              {selectedPeriod}
            </p>

          </div>

        </div>

      </div>

      {/* =====================================================
          FILTER CONTAINER
      ====================================================== */}

      <div className="rounded-[22px] border border-white/[0.07] bg-[#0D1428] p-2">

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">

          {filters.map((filter) => {

            const isActive =
              selectedPeriod === filter.value;

            const Icon = filter.icon;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() =>
                  onPeriodChange(filter.value)
                }
                aria-pressed={isActive}
                className={`group relative overflow-hidden rounded-2xl p-4 text-left transition-all duration-300 ${
                  isActive
                    ? "bg-[#182848] shadow-[0_8px_25px_rgba(0,0,0,0.18)]"
                    : "bg-transparent hover:bg-[#151D35]"
                }`}
              >

                {/* Active Glow */}

                {isActive && (
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#D4AF37]/10 blur-2xl" />
                )}

                <div className="relative flex items-center gap-4">

                  {/* Icon */}

                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-[#D4AF37] text-[#0B1026] shadow-md shadow-[#D4AF37]/10"
                        : "bg-[#151D35] text-slate-500 group-hover:bg-[#1A243D] group-hover:text-[#D4AF37]"
                    }`}
                  >
                    <Icon size={19} />
                  </div>

                  {/* Text */}

                  <div className="min-w-0 flex-1">

                    <p
                      className={`text-sm font-bold ${
                        isActive
                          ? "text-white"
                          : "text-slate-300 group-hover:text-white"
                      }`}
                    >
                      {filter.label}
                    </p>

                    <p
                      className={`mt-1 text-[11px] ${
                        isActive
                          ? "text-slate-400"
                          : "text-slate-600 group-hover:text-slate-500"
                      }`}
                    >
                      {filter.description}
                    </p>

                  </div>

                  {/* Check */}

                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-[#D4AF37] text-[#0B1026] scale-100"
                        : "scale-75 bg-white/[0.04] text-transparent"
                    }`}
                  >
                    <Check size={14} strokeWidth={3} />
                  </div>

                </div>

                {/* Bottom Active Line */}

                <div
                  className={`absolute bottom-0 left-4 right-4 h-[2px] rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-[#D4AF37] opacity-100"
                      : "bg-transparent opacity-0"
                  }`}
                />

              </button>
            );
          })}

        </div>

      </div>

      {/* =====================================================
          MOBILE CURRENT VIEW
      ====================================================== */}

      <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/[0.07] bg-[#151D35] px-4 py-3 sm:hidden">

        <div className="flex items-center gap-3">

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/10">

            {currentFilter && (
              <currentFilter.icon
                size={16}
                className="text-[#D4AF37]"
              />
            )}

          </div>

          <div>

            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Current View
            </p>

            <p className="mt-0.5 text-sm font-bold text-white">
              {currentFilter?.label} Report
            </p>

          </div>

        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D4AF37] text-[#0B1026]">
          <Check size={15} strokeWidth={3} />
        </div>

      </div>

    </div>
  );
}





