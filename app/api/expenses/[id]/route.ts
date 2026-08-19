import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// GET SINGLE EXPENSE
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const { id } = await params;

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

    if (!expense || expense.userId !== session.user.id) {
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
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const { id } = await params;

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

    if (!existingExpense || existingExpense.userId !== session.user.id) {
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
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const { id } = await params;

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

    if (!existingExpense || existingExpense.userId !== session.user.id) {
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
