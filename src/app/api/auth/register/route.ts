import { NextRequest, NextResponse } from "next/server";
import { pb } from "@/lib/pocketbase";
import { validateRegisterData } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = validateRegisterData(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validation.error.issues,
        },
        { status: 400 }
      );
    }

    const { name, username, email, password } = validation.data;

    const userData = {
      name,
      username,
      email,
      password,
      passwordConfirm: password,
    };

    await pb.collection("users").create(userData);

    const authData = await pb
      .collection("users")
      .authWithPassword(email, password);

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
  } catch (error: unknown) {
    console.error("Register error:", error);

    if (
      error &&
      typeof error === "object" &&
      "data" in error &&
      error.data &&
      typeof error.data === "object" &&
      "message" in error.data
    ) {
      return NextResponse.json({ error: error.data.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
