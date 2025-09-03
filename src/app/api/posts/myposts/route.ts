import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const supabase = createServerComponentClient({ cookies });
    // Get the current session
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      return NextResponse.json(
        { error: "Error fetching user" },
        { status: 500 }
      );
    }

    if (!user) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }
    const id = user?.id;

    // Fetch posts for the authenticated user
    const { data, error } = await supabase
      .from("post_tbl")
      .select(`*`)
      .eq("user_id", id);

    if (error) {
      return NextResponse.json(
        { error: "Error fetching user's posts" },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
