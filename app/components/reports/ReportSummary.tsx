"use client";

type ReportPeriod = "weekly" | "monthly" | "yearly";

interface ReportSummaryProps {
  period: ReportPeriod;
  totalExpenses: number;
  totalAmount: number;
  todayExpense: number;
  monthlyExpense: number;
  averageExpense: number;
  highestExpense: number;
}

export default function ReportSummary({
  period,
  totalExpenses,
  totalAmount,
  todayExpense,
  monthlyExpense,
  averageExpense,
  highestExpense,
}: ReportSummaryProps) {
  const periodLabel = {
    weekly: "Weekly",
    monthly: "Monthly",
    yearly: "Yearly",
  };

  const currentPeriod = periodLabel[period];

  // ==========================================
  // SUMMARY CARDS
  // ==========================================

  const summaryCards = [
    {
      title: `${currentPeriod} Expense`,
      value: totalAmount,
      description: "Total spending",
      icon: "₹",
      featured: true,
    },
    {
      title: "Total Transactions",
      value: totalExpenses,
      description: `${currentPeriod} transactions`,
      icon: "▤",
      isCount: true,
    },
    {
      title: "Average Expense",
      value: averageExpense,
      description: "Per transaction",
      icon: "≈",
    },
    {
      title: "Highest Expense",
      value: highestExpense,
      description: "Maximum spending",
      icon: "↑",
    },
    {
      title: "Today's Expense",
      value: todayExpense,
      description: "Spending today",
      icon: "◷",
    },
    {
      title: "This Month",
      value: monthlyExpense,
      description: "Current month spending",
      icon: "▦",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

      {summaryCards.map((card, index) => {
        const displayValue = card.isCount
          ? card.value.toLocaleString("en-IN")
          : `₹${Number(card.value).toLocaleString(
              "en-IN",
              {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }
            )}`;

        return (
          <div
            key={card.title}
            className={`group relative overflow-hidden rounded-[22px] border transition-all duration-300 hover:-translate-y-1 ${
              card.featured
                ? "border-[#182848] bg-[#182848] shadow-[0_12px_30px_rgba(24,40,72,0.18)]"
                : "border-[#DDD8EA] bg-[#FAF9FD] shadow-[0_8px_25px_rgba(38,31,70,0.06)] hover:border-[#CFC7E0] hover:shadow-[0_14px_35px_rgba(38,31,70,0.10)]"
            }`}
          >

            {/* ======================================
                DECORATIVE BACKGROUND
            ======================================= */}

            <div
              className={`absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl transition-all duration-300 group-hover:scale-125 ${
                card.featured
                  ? "bg-[#5B3FA8]/30"
                  : "bg-[#5B3FA8]/10"
              }`}
            />

            <div
              className={`absolute -bottom-12 -left-8 h-24 w-24 rounded-full blur-2xl ${
                card.featured
                  ? "bg-[#7562B8]/20"
                  : "bg-[#7562B8]/5"
              }`}
            />

            {/* ======================================
                CARD CONTENT
            ======================================= */}

            <div className="relative p-5">

              {/* Top Row */}

              <div className="flex items-start justify-between gap-4">

                {/* Title */}

                <div className="min-w-0">

                  <p
                    className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                      card.featured
                        ? "text-[#CFC8E2]"
                        : "text-[#858091]"
                    }`}
                  >
                    {card.title}
                  </p>

                  {/* Value */}

                  <h2
                    className={`mt-2 truncate text-[28px] font-bold tracking-tight ${
                      card.featured
                        ? "text-white"
                        : "text-[#29243D]"
                    }`}
                  >
                    {displayValue}
                  </h2>

                </div>

                {/* Icon */}

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold transition-all duration-300 group-hover:scale-105 ${
                    card.featured
                      ? "bg-white/10 text-white"
                      : "bg-[#ECE8F5] text-[#5B3FA8]"
                  }`}
                >
                  {card.icon}
                </div>

              </div>

              {/* Bottom Info */}

              <div
                className={`mt-5 flex items-center gap-2 border-t pt-4 ${
                  card.featured
                    ? "border-white/10"
                    : "border-[#E5E0EC]"
                }`}
              >

                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                    card.featured
                      ? "bg-[#5B3FA8] text-white"
                      : "bg-[#ECE8F5] text-[#5B3FA8]"
                  }`}
                >
                  ✓
                </div>

                <p
                  className={`text-xs ${
                    card.featured
                      ? "text-[#D5D0E4]"
                      : "text-[#858091]"
                  }`}
                >
                  {card.description}
                </p>

              </div>

            </div>

            {/* ======================================
                FEATURED CARD ACCENT
            ======================================= */}

            {card.featured && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#5B3FA8]" />
            )}

            {/* ======================================
                NORMAL CARD ACCENT
            ======================================= */}

            {!card.featured && (
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#5B3FA8] transition-all duration-300 group-hover:w-full" />
            )}

          </div>
        );
      })}

    </div>
  );
}