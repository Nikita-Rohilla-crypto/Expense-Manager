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
    },
    {
      label: "Monthly",
      value: "monthly" as const,
    },
    {
      label: "Yearly",
      value: "yearly" as const,
    },
  ];

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Heading */}
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Expense Report
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Select a period to view your expense report
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex w-full rounded-xl bg-gray-100 p-1 sm:w-auto">
          {filters.map((filter) => {
            const isActive = selectedPeriod === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => onPeriodChange(filter.value)}
                className={`flex-1 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 sm:flex-none ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-white hover:text-blue-600"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}