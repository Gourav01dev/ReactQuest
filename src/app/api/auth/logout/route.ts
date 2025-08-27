import { NextRequest, NextResponse } from "next/server";
import { pb } from "@/lib/pocketbase";

export async function POST(request: NextRequest) {
  try {
    pb.authStore.clear();

    const response = NextResponse.json({ message: "Logged out successfully" });

    response.cookies.set("pb_auth", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
