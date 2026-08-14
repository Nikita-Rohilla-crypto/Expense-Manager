import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// =======================
// Add Expense (POST)
// =======================
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      title,
      amount,
      category,
      date,
      paymentMethod,
      description,
    } = body;

    // Validation
    if (
      !title ||
      !amount ||
      !category ||
      !date ||
      !paymentMethod
    ) {
      return NextResponse.json(
        { message: "All required fields are mandatory." },
        { status: 400 }
      );
    }

    // Save expense
    const expense = await prisma.expense.create({
      data: {
        title,
        amount: Number(amount),
        category,
        date: new Date(date),
        paymentMethod,
        description,
      },
    });

    return NextResponse.json(
      {
        message: "Expense added successfully!",
        expense,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// // =======================
// // Get All Expenses (GET)
// // =======================
// // export async function GET() {
// //   try {
// //     const expenses = await prisma.expense.findMany({
// //       orderBy: {
// //         date: "desc",
// //       },
// //     });

// //     return NextResponse.json(expenses, {
// //       status: 200,
// //     });
// //   } catch (error) {
// //     console.error(error);

// //     return NextResponse.json(
// //       { message: "Internal Server Error" },
// //       { status: 500 }
// //     );
// //   }
// }