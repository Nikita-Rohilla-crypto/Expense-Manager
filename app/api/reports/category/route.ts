// import { NextRequest, NextResponse } from "next/server";
// import { getServerSession } from "next-auth";

// import { prisma } from "@/lib/prisma";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// export async function GET(request: NextRequest) {
//   try {
//     // ==========================
//     // CHECK LOGIN
//     // ==========================
//     const session = await getServerSession(authOptions);

//     if (!session?.user?.email) {
//       return NextResponse.json(
//         {
//           message: "Unauthorized. Please login first.",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     // ==========================
//     // FIND CURRENT USER
//     // ==========================
//     const user = await prisma.user.findUnique({
//       where: {
//         email: session.user.email,
//       },
//       select: {
//         id: true,
//       },
//     });

//     if (!user) {
//       return NextResponse.json(
//         {
//           message: "User not found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     // ==========================
//     // GET USER EXPENSES
//     // ==========================
//     const expenses = await prisma.expense.findMany({
//       where: {
//         userId: user.id,
//       },
//       select: {
//         id: true,
//         title: true,
//         amount: true,
//         category: true,
//         date: true,
//         paymentMethod: true,
//         description: true,
//       },
//       orderBy: {
//         date: "desc",
//       },
//     });

//     // ==========================
//     // CATEGORY SUMMARY
//     // ==========================
//     const categorySummary: Record<string, number> = {};

//     expenses.forEach((expense) => {
//       if (!categorySummary[expense.category]) {
//         categorySummary[expense.category] = 0;
//       }

//       categorySummary[expense.category] += expense.amount;
//     });

//     // ==========================
//     // CATEGORY DETAILS
//     // ==========================
//     const categories = Object.entries(categorySummary).map(
//       ([category, amount]) => {
//         const categoryExpenses = expenses.filter(
//           (expense) => expense.category === category
//         );

//         return {
//           category,
//           amount,
//           totalTransactions: categoryExpenses.length,
//           expenses: categoryExpenses,
//         };
//       }
//     );

//     // Highest expense category first
//     categories.sort(
//       (a, b) => b.amount - a.amount
//     );

//     // ==========================
//     // TOTAL EXPENSE
//     // ==========================
//     const totalExpense = expenses.reduce(
//       (total, expense) => total + expense.amount,
//       0
//     );

//     // ==========================
//     // RESPONSE
//     // ==========================
//     return NextResponse.json(
//       {
//         totalExpense,
//         totalCategories: categories.length,
//         categories,
//       },
//       {
//         status: 200,
//       }
//     );
//   } catch (error) {
//     console.error(
//       "CATEGORY REPORT ERROR:",
//       error
//     );

//     return NextResponse.json(
//       {
//         message:
//           "Unable to fetch category report.",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }