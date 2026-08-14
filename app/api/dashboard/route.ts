import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    // Total Expenses
    const totalExpenses = await prisma.expense.count();

    // Total Amount
    const totalAmount = await prisma.expense.aggregate({
      _sum: {
        amount: true,
      },
    });

    // Today's Date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Today's Expenses
    const todayExpenses = await prisma.expense.count({
      where: {
        date: {
          gte: today,
        },
      },
    });

    // Current Month
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    // Monthly Expenses
    const monthlyExpenses = await prisma.expense.aggregate({
      where: {
        date: {
          gte: firstDay,
          lte: lastDay,
        },
      },
      _sum: {
        amount: true,
      },
    });

    // Recent 5 Expenses
    const recentExpenses = await prisma.expense.findMany({
      orderBy: {
        date: "desc",
      },
      take: 5,
    });

    return NextResponse.json(
      {
        success: true,
        dashboard: {
          totalExpenses,
          totalAmount: totalAmount._sum.amount || 0,
          todayExpenses,
          monthlyExpense: monthlyExpenses._sum.amount || 0,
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