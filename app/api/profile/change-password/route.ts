import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ==========================
// CHANGE PASSWORD
// ==========================
export async function PUT(request: NextRequest) {
  try {
    // ==========================
    // CHECK LOGIN SESSION
    // ==========================
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        {
          message: "Unauthorized. Please login first.",
        },
        {
          status: 401,
        },
      );
    }

    // ==========================
    // GET REQUEST BODY
    // ==========================
    const body = await request.json();

    const currentPassword = body.currentPassword;
    const newPassword = body.newPassword;

    // ==========================
    // VALIDATION
    // ==========================
    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        {
          message: "Current password and new password are required.",
        },
        {
          status: 400,
        },
      );
    }

    // ==========================
    // PASSWORD LENGTH
    // ==========================
    if (newPassword.length < 4) {
      return NextResponse.json(
        {
          message: "New password must contain at least 4 characters.",
        },
        {
          status: 400,
        },
      );
    }

    // ==========================
    // FIND CURRENT USER
    // ==========================
    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
      select: {
        id: true,
        email: true,
        password: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          message: "User not found.",
        },
        {
          status: 404,
        },
      );
    }

    if (!user.password) {
      return NextResponse.json(
        {
          message:
            "This account does not have a password. Please use the appropriate login method.",
        },
        {
          status: 400,
        },
      );
    }

    // ==========================
    // CHECK CURRENT PASSWORD
    // ==========================
    const isPasswordCorrect = await bcrypt.compare(
      currentPassword,
      user.password,
    );

    if (!isPasswordCorrect) {
      return NextResponse.json(
        {
          message: "Current password is incorrect.",
        },
        {
          status: 400,
        },
      );
    }

    // ==========================
    // CHECK SAME PASSWORD
    // ==========================
    const isSamePassword = await bcrypt.compare(newPassword, user.password);

    if (isSamePassword) {
      return NextResponse.json(
        {
          message: "New password must be different from your current password.",
        },
        {
          status: 400,
        },
      );
    }

    // ==========================
    // HASH NEW PASSWORD
    // ==========================
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // ==========================
    // UPDATE PASSWORD
    // ==========================
    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        password: hashedPassword,
      },
    });

    // ==========================
    // SUCCESS RESPONSE
    // ==========================
    return NextResponse.json(
      {
        message: "Password changed successfully.",
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("CHANGE PASSWORD ERROR:", error);

    return NextResponse.json(
      {
        message: "Unable to change password. Please try again.",
      },
      {
        status: 500,
      },
    );
  }
}
