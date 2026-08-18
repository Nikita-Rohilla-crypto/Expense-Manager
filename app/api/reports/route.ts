import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const prisma = new PrismaClient();

export async function GET() {
  try {
    // ==========================================
    // GET LOGGED-IN USER SESSION
    // ==========================================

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

    // ==========================================
    // FIND USER
    // ==========================================

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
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

    // ==========================================
    // CURRENT DATE
    // ==========================================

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

    // ==========================================
    // 1. TOTAL NUMBER OF EXPENSES
    // ==========================================

    const totalExpenses = await prisma.expense.count({
      where: {
        userId: userId,
      },
    });

    // ==========================================
    // 2. TOTAL EXPENSE AMOUNT
    // ==========================================

    const totalAmountResult = await prisma.expense.aggregate({
      where: {
        userId: userId,
      },
      _sum: {
        amount: true,
      },
    });

    const totalAmount = totalAmountResult._sum.amount || 0;

    // ==========================================
    // 3. TODAY'S EXPENSE
    // ==========================================

    const todayExpenseResult = await prisma.expense.aggregate({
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

    // ==========================================
    // 4. CURRENT MONTH EXPENSE
    // ==========================================

    const monthlyExpenseResult = await prisma.expense.aggregate({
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

    // ==========================================
    // 5. AVERAGE EXPENSE
    // ==========================================

    const averageExpenseResult = await prisma.expense.aggregate({
      where: {
        userId: userId,
      },

      _avg: {
        amount: true,
      },
    });

    const averageExpense =
      averageExpenseResult._avg.amount || 0;

    // ==========================================
    // 6. HIGHEST EXPENSE
    // ==========================================

    const highestExpenseResult =
      await prisma.expense.aggregate({
        where: {
          userId: userId,
        },

        _max: {
          amount: true,
        },
      });

    const highestExpense =
      highestExpenseResult._max.amount || 0;

    // ==========================================
    // 7. CATEGORY-WISE EXPENSE
    // ==========================================

    const allExpenses = await prisma.expense.findMany({
      where: {
        userId: userId,
      },

      select: {
        amount: true,
        category: true,
        paymentMethod: true,
      },
    });

    // ==========================================
    // CATEGORY CALCULATION
    // ==========================================

    const categoryMap: Record<string, number> = {};

    allExpenses.forEach((expense) => {
      const category = expense.category || "Other";

      if (!categoryMap[category]) {
        categoryMap[category] = 0;
      }

      categoryMap[category] += expense.amount;
    });

    const categoryWise = Object.entries(categoryMap)
      .map(([category, amount]) => ({
        category,
        amount,
      }))
      .sort((a, b) => b.amount - a.amount);

    // ==========================================
    // 8. PAYMENT METHOD-WISE EXPENSE
    // ==========================================

    const paymentMethodMap: Record<string, number> = {};

    allExpenses.forEach((expense) => {
      const paymentMethod =
        expense.paymentMethod || "Other";

      if (!paymentMethodMap[paymentMethod]) {
        paymentMethodMap[paymentMethod] = 0;
      }

      paymentMethodMap[paymentMethod] += expense.amount;
    });

    const paymentMethodWise = Object.entries(
      paymentMethodMap
    )
      .map(([paymentMethod, amount]) => ({
        paymentMethod,
        amount,
      }))
      .sort((a, b) => b.amount - a.amount);

    // ==========================================
    // FINAL RESPONSE
    // ==========================================

    return NextResponse.json(
      {
        success: true,

        report: {
          totalExpenses,
          totalAmount,
          todayExpense,
          monthlyExpense,
          averageExpense,
          highestExpense,

          categoryWise,
          paymentMethodWise,
        },
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Reports API Error:", error);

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