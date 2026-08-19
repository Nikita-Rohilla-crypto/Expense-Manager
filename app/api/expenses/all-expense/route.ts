import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ==============================
// GET - All Expenses for the logged-in user
// ==============================
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Please login first." },
        { status: 401 }
      );
    }

    const expenses = await prisma.expense.findMany({
      where: {
        userId: session.user.id,
      },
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
