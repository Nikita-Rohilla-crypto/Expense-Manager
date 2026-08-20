import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const prisma = new PrismaClient();

export async function GET() {
  try {
    // ==============================
    // LOGGED-IN USER
    // ==============================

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

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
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

    // ==============================
    // CURRENT DATE
    // ==============================

    const now = new Date();

    // Start of today
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    // Start of tomorrow
    const startOfTomorrow = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1
    );

    // Start of current month
    const startOfMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    // Start of next month
    const startOfNextMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      1
    );

    // ==============================
    // 1. TOTAL NUMBER OF EXPENSES
    // ==============================

    const totalExpenses = await prisma.expense.count({
      where: { userId },
    });

    // ==============================
    // 2. TOTAL AMOUNT OF ALL EXPENSES
    // ==============================

    const totalAmount = await prisma.expense.aggregate({
      where: { userId },
      _sum: {
        amount: true,
      },
    });

    // ==============================
    // 3. TODAY'S EXPENSE
    // ==============================

    const todayExpenses = await prisma.expense.aggregate({
      where: {
        userId,
        date: {
          gte: startOfToday,
          lt: startOfTomorrow,
        },
      },

      _sum: {
        amount: true,
      },
    });

    // ==============================
    // 4. CURRENT MONTH EXPENSE
    // ==============================

    const monthlyExpenses = await prisma.expense.aggregate({
      where: {
        userId,
        date: {
          gte: startOfMonth,
          lt: startOfNextMonth,
        },
      },

      _sum: {
        amount: true,
      },
    });

    // ==============================
    // 5. MONTHLY BUDGET
    // ==============================

    const budget = user.budget;

    // ==============================
    // 6. REMAINING BUDGET
    // ==============================

    const monthlyExpense =
      monthlyExpenses._sum.amount || 0;

    const remainingBudget =
      budget - monthlyExpense;

    // ==============================
    // 7. RECENT 5 EXPENSES
    // ==============================

    const recentExpenses = await prisma.expense.findMany({
      where: { userId },
      orderBy: {
        date: "desc",
      },

      take: 5,
    });

    // ==============================
    // RESPONSE
    // ==============================

    return NextResponse.json(
      {
        success: true,

        dashboard: {
          // Total transactions
          totalExpenses,

          // Total amount of all expenses
          totalAmount: totalAmount._sum.amount || 0,

          // Today's expense
          todayExpense:
            todayExpenses._sum.amount || 0,

          // Current month's expense
          monthlyExpense,

          // Monthly budget
          budget,

          // Remaining budget
          remainingBudget,

          // Recent expenses
          recentExpenses,
        },
      },

      { status: 200 }
    );
  } catch (error) {
    console.error("Dashboard Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

