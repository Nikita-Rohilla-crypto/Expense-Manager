// import { NextRequest, NextResponse } from "next/server";

// export async function POST(request: NextRequest) {
//   const { email, password } = await request.json();

//   console.log("Email:", email);
//   console.log("Password:", password);

//   // Simple validation
//   if (
//     email === "test@example.com" &&
//     password === "123456"
//   ) {
//     return NextResponse.json({
//       success: true,
//       message: "Login Successful",
//     });
//   }

//   return NextResponse.json(
//     {
//       success: false,
//       message: "Invalid Email or Password",
//     },
//     { status: 401 }
//   );
// }






import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and Password are required." },
        { status: 400 }
      );
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 }
      );
    }

    // Success
    return NextResponse.json(
      {
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}