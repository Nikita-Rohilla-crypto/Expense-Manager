"use client";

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
      icon: "📅",
      description: "7 days",
    },
    {
      label: "Monthly",
      value: "monthly" as const,
      icon: "📊",
      description: "This month",
    },
    {
      label: "Yearly",
      value: "yearly" as const,
      icon: "📈",
      description: "12 months",
    },
  ];

  return (
    <div className="w-full">

      {/* =================================================
          HEADER
      ================================================== */}

      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-4">

          {/* Icon */}

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5B3FA8] text-lg text-white shadow-md shadow-[#5B3FA8]/20">
            📊
          </div>

          {/* Text */}

          <div>

            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A70A2]">
              Analytics
            </p>

            <h2 className="mt-1 text-xl font-bold text-[#29243D]">
              Expense Report
            </h2>

            <p className="mt-1 text-xs text-[#858091]">
              Select a period to analyze your spending.
            </p>

          </div>

        </div>

        {/* Active Period Badge */}

        <div className="hidden rounded-xl border border-[#D8D1E5] bg-[#F5F3F9] px-4 py-2 sm:block">

          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#858091]">
            Current View
          </p>

          <p className="mt-0.5 text-sm font-bold capitalize text-[#5B3FA8]">
            {selectedPeriod}
          </p>

        </div>

      </div>

      {/* =================================================
          FILTER CONTAINER
      ================================================== */}

      <div className="rounded-2xl border border-[#DDD8EA] bg-[#F5F3F9] p-1.5">

        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">

          {filters.map((filter) => {

            const isActive =
              selectedPeriod ===
              filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() =>
                  onPeriodChange(
                    filter.value
                  )
                }
                aria-pressed={isActive}
                className={`group relative flex items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-all duration-300 ${
                  isActive
                    ? "bg-[#182848] text-white shadow-[0_6px_18px_rgba(24,40,72,0.18)]"
                    : "bg-transparent text-[#5F596E] hover:bg-[#FAF9FD] hover:text-[#302B43]"
                }`}
              >

                {/* Icon */}

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base transition-all duration-300 ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "bg-[#ECE8F5] text-[#5B3FA8] group-hover:bg-[#E5E0F0]"
                  }`}
                >
                  {filter.icon}
                </div>

                {/* Label */}

                <div className="min-w-0 flex-1">

                  <p
                    className={`text-sm font-bold ${
                      isActive
                        ? "text-white"
                        : "text-[#302B43]"
                    }`}
                  >
                    {filter.label}
                  </p>

                  <p
                    className={`mt-0.5 text-[11px] ${
                      isActive
                        ? "text-[#D5D0E4]"
                        : "text-[#858091]"
                    }`}
                  >
                    {filter.description}
                  </p>

                </div>

                {/* Active Indicator */}

                {isActive && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#5B3FA8] text-xs font-bold text-white shadow-sm">
                    ✓
                  </div>
                )}

              </button>
            );
          })}

        </div>

      </div>

      {/* =================================================
          MOBILE CURRENT VIEW
      ================================================== */}

      <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E2DDEB] bg-[#FAF9FD] px-4 py-3 sm:hidden">

        <div>

          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#858091]">
            Current View
          </p>

          <p className="mt-0.5 text-sm font-bold capitalize text-[#5B3FA8]">
            {selectedPeriod} Report
          </p>

        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECE8F5] text-sm">
          ✓
        </div>

      </div>

    </div>
  );
}


