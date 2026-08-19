import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const prisma = new PrismaClient();

type ReportPeriod = "weekly" | "monthly" | "yearly";

export async function GET(request: NextRequest) {
  try {
    // =====================================================
    // GET REPORT TYPE FROM URL
    // =====================================================

    const { searchParams } = new URL(request.url);

    const type = searchParams.get("type");

    const reportType: ReportPeriod =
      type === "weekly" ||
      type === "monthly" ||
      type === "yearly"
        ? type
        : "monthly";

    // =====================================================
    // GET LOGGED-IN USER
    // =====================================================

    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Please login first.",
        },
        { status: 401 }
      );
    }

    // =====================================================
    // FIND USER
    // =====================================================

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
      select: {
        id: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 }
      );
    }

    const userId = user.id;

    // =====================================================
    // CURRENT DATE
    // =====================================================

    const now = new Date();

    // =====================================================
    // TODAY
    // =====================================================

    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    const startOfTomorrow = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1
    );

    // =====================================================
    // CURRENT WEEK
    // Monday = first day
    // Sunday = last day
    // =====================================================

    const startOfWeek = new Date(now);

    const currentDay = startOfWeek.getDay();

    const daysFromMonday =
      currentDay === 0 ? 6 : currentDay - 1;

    startOfWeek.setDate(
      startOfWeek.getDate() - daysFromMonday
    );

    startOfWeek.setHours(0, 0, 0, 0);

    const startOfNextWeek = new Date(
      startOfWeek
    );

    startOfNextWeek.setDate(
      startOfNextWeek.getDate() + 7
    );

    // =====================================================
    // CURRENT MONTH
    // =====================================================

    const startOfMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    const startOfNextMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      1
    );

    // =====================================================
    // CURRENT YEAR
    // =====================================================

    const startOfYear = new Date(
      now.getFullYear(),
      0,
      1
    );

    const startOfNextYear = new Date(
      now.getFullYear() + 1,
      0,
      1
    );

    // =====================================================
    // SELECT REPORT DATE RANGE
    // =====================================================

    let reportStartDate: Date;
    let reportEndDate: Date;

    switch (reportType) {
      case "weekly":
        reportStartDate = startOfWeek;
        reportEndDate = startOfNextWeek;
        break;

      case "yearly":
        reportStartDate = startOfYear;
        reportEndDate = startOfNextYear;
        break;

      case "monthly":
      default:
        reportStartDate = startOfMonth;
        reportEndDate = startOfNextMonth;
        break;
    }

    // =====================================================
    // COMMON WHERE CONDITION
    // =====================================================

    const reportWhere = {
      userId: userId,
      date: {
        gte: reportStartDate,
        lt: reportEndDate,
      },
    };

    // =====================================================
    // GET EXPENSES
    //
    // ExpenseChart ke liye amount + date
    // CategoryChart ke liye category
    // Payment Method ke liye paymentMethod
    // =====================================================

    const expenses = await prisma.expense.findMany({
      where: reportWhere,

      select: {
        amount: true,
        date: true,
        category: true,
        paymentMethod: true,
      },

      orderBy: {
        date: "asc",
      },
    });

    // =====================================================
    // 1. TOTAL NUMBER OF EXPENSES
    // =====================================================

    const totalExpenses = expenses.length;

    // =====================================================
    // 2. TOTAL EXPENSE AMOUNT
    // =====================================================

    const totalAmount = expenses.reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

    // =====================================================
    // 3. TODAY'S EXPENSE
    //
    // Ye current selected report se independent hai.
    // =====================================================

    const todayExpenseResult =
      await prisma.expense.aggregate({
        where: {
          userId: userId,
          date: {
            gte: startOfToday,
            lt: startOfTomorrow,
          },
        },

        _sum: {
          amount: true,
        },
      });

    const todayExpense =
      todayExpenseResult._sum.amount || 0;

    // =====================================================
    // 4. CURRENT MONTH EXPENSE
    //
    // Ye bhi current month ka actual total rahega.
    // =====================================================

    const monthlyExpenseResult =
      await prisma.expense.aggregate({
        where: {
          userId: userId,
          date: {
            gte: startOfMonth,
            lt: startOfNextMonth,
          },
        },

        _sum: {
          amount: true,
        },
      });

    const monthlyExpense =
      monthlyExpenseResult._sum.amount || 0;

    // =====================================================
    // 5. AVERAGE EXPENSE
    // =====================================================

    const averageExpense =
      totalExpenses > 0
        ? totalAmount / totalExpenses
        : 0;

    // =====================================================
    // 6. HIGHEST EXPENSE
    // =====================================================

    const highestExpense =
      expenses.length > 0
        ? Math.max(
            ...expenses.map(
              (expense) =>
                Number(expense.amount || 0)
            )
          )
        : 0;

    // =====================================================
    // 7. CATEGORY-WISE EXPENSE
    // =====================================================

    const categoryMap: Record<
      string,
      number
    > = {};

    expenses.forEach((expense) => {
      const category =
        expense.category?.trim() || "Other";

      if (!categoryMap[category]) {
        categoryMap[category] = 0;
      }

      categoryMap[category] +=
        Number(expense.amount || 0);
    });

    const categoryWise = Object.entries(
      categoryMap
    )
      .map(([category, amount]) => ({
        category,
        amount,
      }))
      .sort(
        (a, b) => b.amount - a.amount
      );

    // =====================================================
    // 8. PAYMENT METHOD-WISE EXPENSE
    // =====================================================

    const paymentMethodMap: Record<
      string,
      number
    > = {};

    expenses.forEach((expense) => {
      const paymentMethod =
        expense.paymentMethod?.trim() ||
        "Other";

      if (!paymentMethodMap[paymentMethod]) {
        paymentMethodMap[paymentMethod] = 0;
      }

      paymentMethodMap[paymentMethod] +=
        Number(expense.amount || 0);
    });

    const paymentMethodWise =
      Object.entries(paymentMethodMap)
        .map(
          ([paymentMethod, amount]) => ({
            paymentMethod,
            amount,
          })
        )
        .sort(
          (a, b) => b.amount - a.amount
        );

    // =====================================================
    // 9. EXPENSE DATA FOR CHART
    //
    // Sirf amount + date frontend ko bhejenge.
    // =====================================================

    const chartExpenses = expenses.map(
      (expense) => ({
        amount: Number(expense.amount || 0),
        date: expense.date.toISOString(),
      })
    );

    // =====================================================
    // FINAL RESPONSE
    // =====================================================

    return NextResponse.json(
      {
        success: true,

        reportType: reportType,

        dateRange: {
          start: reportStartDate.toISOString(),
          end: reportEndDate.toISOString(),
        },

        report: {
          // Summary
          totalExpenses,
          totalAmount,
          todayExpense,
          monthlyExpense,
          averageExpense,
          highestExpense,

          // CategoryChart
          categoryWise,

          // Payment Method section
          paymentMethodWise,

          // ExpenseChart
          expenses: chartExpenses,
        },
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "Reports API Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}