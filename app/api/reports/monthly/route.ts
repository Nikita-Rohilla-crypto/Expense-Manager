// import { NextRequest, NextResponse } from "next/server";
// import { getServerSession } from "next-auth";
// import { prisma } from "@/lib/prisma";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// export async function GET(request: NextRequest) {
//   try {
//     // Check login
//     const session = await getServerSession(authOptions);

//     if (!session?.user?.email) {
//       return NextResponse.json(
//         { message: "Unauthorized. Please login first." },
//         { status: 401 },
//       );
//     }

//     // Get month from URL
//     const { searchParams } = new URL(request.url);

//     const month = searchParams.get("month");

//     if (!month) {
//       return NextResponse.json(
//         { message: "Month is required. Example: 2026-08" },
//         { status: 400 },
//       );
//     }

//     // Validate month format
//     const monthRegex = /^\d{4}-\d{2}$/;

//     if (!monthRegex.test(month)) {
//       return NextResponse.json(
//         { message: "Invalid month format. Use YYYY-MM." },
//         { status: 400 },
//       );
//     }

//     // Find logged-in user
//     const user = await prisma.user.findUnique({
//       where: {
//         email: session.user.email,
//       },
//       select: {
//         id: true,
//       },
//     });

//     if (!user) {
//       return NextResponse.json({ message: "User not found." }, { status: 404 });
//     }

//     // Start of selected month
//     const startDate = new Date(`${month}-01T00:00:00`);

//     // Start of next month
//     const endDate = new Date(startDate);

//     endDate.setMonth(endDate.getMonth() + 1);

//     // Get expenses
//     const expenses = await prisma.expense.findMany({
//       where: {
//         userId: user.id,
//         date: {
//           gte: startDate,
//           lt: endDate,
//         },
//       },
//       orderBy: {
//         date: "desc",
//       },
//     });

//     // Calculate total
//     const totalExpense = expenses.reduce(
//       (total, expense) => total + Number(expense.amount),
//       0,
//     );

//     return NextResponse.json(
//       {
//         month,
//         totalExpense,
//         totalTransactions: expenses.length,
//         expenses,
//       },
//       { status: 200 },
//     );
//   } catch (error) {
//     console.error("MONTHLY REPORT ERROR:", error);

//     return NextResponse.json(
//       { message: "Unable to fetch monthly expenses." },
//       { status: 500 },
//     );
//   }
// }
