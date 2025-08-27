import { NextRequest, NextResponse } from "next/server";
import { pb } from "@/lib/pocketbase";

export async function GET(request: NextRequest) {
  try {
    const authCookie = request.cookies.get("pb_auth");

    if (!authCookie) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    pb.authStore.loadFromCookie(authCookie.value);

    if (!pb.authStore.isValid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = {
      id: pb.authStore.model?.id,
      name: pb.authStore.model?.name,
      username: pb.authStore.model?.username,
      email: pb.authStore.model?.email,
      created: pb.authStore.model?.created,
      updated: pb.authStore.model?.updated,
    };

    return NextResponse.json(user);
  } catch (error) {
    console.error("Profile error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
