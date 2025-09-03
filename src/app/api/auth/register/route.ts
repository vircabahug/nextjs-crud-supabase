import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const supabase = await createServerComponentClient({ cookies });
    const { email, password, username } = await req.json();
    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      return NextResponse.json(error.message);
    }

    const { error: insertError } = await supabase
      .from("user_tbl")
      .insert([{ id: data.user?.id, username: username, email: email }]);

    if (insertError) {
      return NextResponse.json({
        errorMessage: "error inserting to custom table.",
      });
    }

    return NextResponse.json({ email: email, username: username });
  } catch (error) {
    return NextResponse.json({ errorMessage: error });
  }
}
