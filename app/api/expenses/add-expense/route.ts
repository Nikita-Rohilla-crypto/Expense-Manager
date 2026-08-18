import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// =======================
// Add Expense (POST)
// =======================
export async function POST(request: NextRequest) {
  try {
    // Get logged-in user session
    const session = await getServerSession(authOptions);

    // Check login
    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Please login first.",
        },
        { status: 401 }
      );
    }

    // Get request body
    const body = await request.json();

    const {
      title,
      amount,
      category,
      date,
      paymentMethod,
      description,
    } = body;

    // =======================
    // Validation
    // =======================

    if (
      !title ||
      amount === undefined ||
      amount === null ||
      !category ||
      !date ||
      !paymentMethod
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "All required fields are mandatory.",
        },
        { status: 400 }
      );
    }

    // Convert amount to number
    const numericAmount = Number(amount);

    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid amount.",
        },
        { status: 400 }
      );
    }

    // Validate date
    const expenseDate = new Date(date);

    if (Number.isNaN(expenseDate.getTime())) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid date.",
        },
        { status: 400 }
      );
    }

    // =======================
    // Check User
    // =======================

    const user = await prisma.user.findUnique({
      where: {
        id: session.user.id,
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

    // =======================
    // Create Expense
    // =======================

    const expense = await prisma.expense.create({
      data: {
        userId: user.id,
        title: String(title),
        amount: numericAmount,
        category: String(category),
        date: expenseDate,
        paymentMethod: String(paymentMethod),
        description: description
          ? String(description)
          : null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Expense added successfully!",
        expense,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST expense error:", error);

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return NextResponse.json(
        {
          success: false,
          message: "Database error while creating expense.",
          error: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Expense create nahi ho paaya.",
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      { status: 500 }
    );
  }
}

// =======================
// Get Expenses (GET)
// =======================
export async function GET() {
  try {
    // Get logged-in user
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Please login first.",
        },
        { status: 401 }
      );
    }

    // Get only current user's expenses
    const expenses = await prisma.expense.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        date: "desc",
      },
    });

    return NextResponse.json(
      {
        success: true,
        expenses,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET expenses error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Expenses fetch nahi ho paaye.",
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      { status: 500 }
    );
  }
}