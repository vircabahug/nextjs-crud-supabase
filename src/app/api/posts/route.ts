import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const supabase = await createServerComponentClient({ cookies });
    const { data, error } = await supabase
      .from("post_tbl")
      .select(`*, user_tbl (username, email)`);
    if (error) {
      return NextResponse.json(
        { error: "Error fetching posts" },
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

export async function POST(req: Request) {
  try {
    const supabase = await createServerComponentClient({ cookies });
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized: User not logged in" },
        { status: 401 }
      );
    }
    const { title, content } = await req.json();
    const { data, error } = await supabase
      .from("post_tbl")
      .insert([{ title, content, user_id: user.id }])
      .select("*, user_tbl (username, email)");
    if (error) {
      return NextResponse.json(
        { error: "Error creating post" },
        { status: 500 }
      );
    }
    return NextResponse.json(data[0], { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
