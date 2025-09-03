import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const supabase = await createServerComponentClient({ cookies });
    const { error } = await supabase.auth.signOut();

    if (error) {
      return NextResponse.json(
        { errorMessage: error.message },
        { status: 500 }
      );
    }
    return NextResponse.json({ message: "Logged out" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ errorMessage: "Error logout" }, { status: 500 });
  }
}
