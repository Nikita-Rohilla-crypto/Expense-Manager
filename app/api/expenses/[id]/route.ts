import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET SINGLE EXPENSE
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    console.log("GET Expense ID:", id);

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Expense ID is required",
        },
        { status: 400 }
      );
    }

    const expense = await prisma.expense.findUnique({
      where: {
        id: id,
      },
    });

    if (!expense) {
      return NextResponse.json(
        {
          success: false,
          message: "Expense not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        expense: expense,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get Expense Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

// UPDATE EXPENSE
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    console.log("PUT Expense ID:", id);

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

    // Check expense
    const existingExpense = await prisma.expense.findUnique({
      where: {
        id: id,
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

    // Update
    const updatedExpense = await prisma.expense.update({
      where: {
        id: id,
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

// DELETE EXPENSE
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    console.log("DELETE Expense ID:", id);

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Expense ID is required",
        },
        { status: 400 }
      );
    }

    // Check expense
    const existingExpense = await prisma.expense.findUnique({
      where: {
        id: id,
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

    // Delete expense
    await prisma.expense.delete({
      where: {
        id: id,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Expense deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete Expense Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}