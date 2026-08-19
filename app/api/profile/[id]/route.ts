import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ==========================
// GET Profile by ID
// ==========================
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    // Check login
    if (!session?.user?.email) {
      return NextResponse.json(
        { message: "Unauthorized. Please login first." },
        { status: 401 }
      );
    }

    const { id } = await context.params;

    // Check ID
    if (!id) {
      return NextResponse.json(
        { message: "User ID is required." },
        { status: 400 }
      );
    }

    // Find current logged-in user
    const sessionUser = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
      select: {
        id: true,
      },
    });

    if (!sessionUser) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    // Prevent accessing another user's profile
    if (sessionUser.id !== id) {
      return NextResponse.json(
        { message: "You are not authorized to access this profile." },
        { status: 403 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        id: id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        budget: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error("GET PROFILE BY ID ERROR:", error);

    return NextResponse.json(
      { message: "Internal Server Error." },
      { status: 500 }
    );
  }
}

// ==========================
// PUT Update Profile by ID
// ==========================
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    // Check login
    if (!session?.user?.email) {
      return NextResponse.json(
        { message: "Unauthorized. Please login first." },
        { status: 401 }
      );
    }

    const { id } = await context.params;

    // Check ID
    if (!id) {
      return NextResponse.json(
        { message: "User ID is required." },
        { status: 400 }
      );
    }

    // Find logged-in user
    const sessionUser = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
      select: {
        id: true,
      },
    });

    if (!sessionUser) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    // User can update only their own profile
    if (sessionUser.id !== id) {
      return NextResponse.json(
        { message: "You are not authorized to update this profile." },
        { status: 403 }
      );
    }

    // Read request body
    const body = await request.json();

    const name = body.name;
    const email = body.email;
    const budget = body.budget;

    // Required fields
    if (!name || !email) {
      return NextResponse.json(
        { message: "Name and email are required." },
        { status: 400 }
      );
    }

    // Validate budget
    if (
      budget !== undefined &&
      (typeof budget !== "number" || budget < 0)
    ) {
      return NextResponse.json(
        { message: "Budget must be a valid positive number." },
        { status: 400 }
      );
    }

    // Check whether new email already belongs to another user
    const existingUser = await prisma.user.findFirst({
      where: {
        email: email.toLowerCase(),
        NOT: {
          id: id,
        },
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "This email is already registered with another account." },
        { status: 409 }
      );
    }

    // Update user
    const updatedUser = await prisma.user.update({
      where: {
        id: id,
      },
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        ...(budget !== undefined && {
          budget: budget,
        }),
      },
      select: {
        id: true,
        name: true,
        email: true,
        budget: true,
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
    console.error("UPDATE PROFILE ERROR:", error);

    return NextResponse.json(
      { message: "Unable to Update Profile." },
      { status: 500 }
    );
  }
}

// ==========================
// DELETE Profile by ID
// ==========================
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    // Check login
    if (!session?.user?.email) {
      return NextResponse.json(
        { message: "Unauthorized. Please login first." },
        { status: 401 }
      );
    }

    const { id } = await context.params;

    // Check ID
    if (!id) {
      return NextResponse.json(
        { message: "User ID is required." },
        { status: 400 }
      );
    }

    // Find logged-in user
    const sessionUser = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
      select: {
        id: true,
      },
    });

    if (!sessionUser) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    // User can delete only their own profile
    if (sessionUser.id !== id) {
      return NextResponse.json(
        { message: "You are not authorized to delete this profile." },
        { status: 403 }
      );
    }

    // Delete user
    await prisma.user.delete({
      where: {
        id: id,
      },
    });

    return NextResponse.json(
      {
        message: "Profile deleted successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE PROFILE ERROR:", error);

    return NextResponse.json(
      { message: "Unable to delete profile." },
      { status: 500 }
    );
  }
}