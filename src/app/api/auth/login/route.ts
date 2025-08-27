import { NextRequest, NextResponse } from "next/server";
import { pb } from "@/lib/pocketbase";
import { validateLoginData } from "@/lib/validation";
import { ClientResponseError } from "pocketbase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = validateLoginData(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validation.error.issues,
        },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;

    const authData = await pb
      .collection("users")
      .authWithPassword(email, password);

    if (!authData.record) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const user = {
      id: authData.record.id,
      name: authData.record.name,
      username: authData.record.username,
      email: authData.record.email,
      created: authData.record.created,
      updated: authData.record.updated,
    };

    const response = NextResponse.json({
      user,
      token: authData.token,
    });

    response.cookies.set("pb_auth", pb.authStore.exportToCookie(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error: any) {
    console.error("Login error:", error);

    if (error instanceof ClientResponseError) {
      if (error.status === 400 || error.status === 401) {
        return NextResponse.json(
          { error: "Invalid credentials" },
          { status: 400 }
        );
      }

      return NextResponse.json(
        {
          error: error.response.message || "Authentication failed",
        },
        { status: error.response.status || 400 }
      );
    }

    return NextResponse.json(
      { error: error?.message || "Internal server error" },
      { status: error?.status || 500 }
    );
  }
}
