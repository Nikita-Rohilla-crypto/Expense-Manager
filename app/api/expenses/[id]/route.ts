import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get Expense ID from URL
    const { id } = await params;

    // Get Request Body
    const body = await request.json();

    const {
      title,
      amount,
      category,
      paymentMethod,
      date,
      description,
    } = body;

    // Validation
    if (!title || !amount || !category) {
      return NextResponse.json(
        {
          success: false,
          message: "All required fields are mandatory",
        },
        { status: 400 }
      );
    }

    // Check if Expense Exists
    const existingExpense = await prisma.expense.findUnique({
      where: {
        id,
      },
    });

    if (!existingExpense) {
      return NextResponse.json(
        {
          success: false,
          message: "Expense not found",
        },
        { status: 404 }
      );
    }

    // Update Expense
    const updatedExpense = await prisma.expense.update({
      where: {
        id,
      },
      data: {
        title,
        amount: Number(amount),
        category,
        paymentMethod,
        date: new Date(date),
        description,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Expense Updated Successfully",
        expense: updatedExpense,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update Expense Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}