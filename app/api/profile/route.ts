import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// ==========================
// GET Profile
// ==========================
export async function GET() {
  try {
    const user = await prisma.user.findFirst({
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(user, { status: 200 });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}


// ==========================
// POST Profile
// ==========================
export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        email: email.toLowerCase(),
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Email already exists." },
        { status: 409 }
      );
    }

    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password,
      },
    });

    return NextResponse.json(
      {
        message: "Profile Created Successfully.",
        user,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Unable to Create Profile." },
      { status: 500 }
    );
  }
}


// ==========================
// UPDATE Profile
// ==========================
export async function PUT(request: NextRequest) {
  try {
    const { id, name, email } = await request.json();

    if (!id || !name || !email) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    const updatedUser = await prisma.user.update({
      where: {
        id,
      },
      data: {
        name,
        email: email.toLowerCase(),
      },
    });

    return NextResponse.json(
      {
        message: "Profile Updated Successfully.",
        user: updatedUser,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Unable to Update Profile." },
      { status: 500 }
    );
  }
}