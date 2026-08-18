import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ==============================
// GET - All Expenses
// ==============================
export async function GET() {
  try {
    const expenses = await prisma.expense.findMany({
      orderBy: {
        date: "desc",
      },
    });

    return NextResponse.json(expenses, {
      status: 200,
    });
  } catch (error) {
    console.error("GET expenses error:", error);

    return NextResponse.json(
      {
        message: "Expenses fetch nahi ho paaye",
      },
      {
        status: 500,
      }
    );
  }
}

// ==============================
// POST - Add Expense
// ==============================
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      title,
      amount,
      category,
      description,
      date,
      paymentMethod,
    } = body;

    // ==============================
    // Validation
    // ==============================
    if (!title || !amount || !category) {
      return NextResponse.json(
        {
          message:
            "Title, amount aur category required hain",
        },
        {
          status: 400,
        }
      );
    }

    // ==============================
    // Create Expense
    // ==============================
    const expense = await prisma.expense.create({
      data: {
        title: title,
        amount: Number(amount),
        category: category,
        description: description || "",
        date: date ? new Date(date) : new Date(),
        paymentMethod: paymentMethod || "Cash",
      },
    });

    // ==============================
    // Success Response
    // ==============================
    return NextResponse.json(
      {
        message: "Expense successfully added",
        expense: expense,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("POST expense error:", error);

    return NextResponse.json(
      {
        message: "Expense create nahi ho paaya",
      },
      {
        status: 500,
      }
    );
  }
}