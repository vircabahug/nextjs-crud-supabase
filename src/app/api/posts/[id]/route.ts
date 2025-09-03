import type { NextApiRequest, NextApiResponse } from "next";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { RequestStore } from "next/dist/server/app-render/work-unit-async-storage.external";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function PUT(
  req: Request,
  { params }: { params: { id: number } }
) {
  const supabase = createServerComponentClient({ cookies });
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { id } = params;
  const { title, content } = await req.json();

  const { data, error } = await supabase
    .from("post_tbl")
    .update({
      title,
      content,
    })
    .eq("id", id)
    .select(`*, user_tbl (username, email)`);

  if (error) {
    return NextResponse.json({ errorMessage: error.message });
  }
  return NextResponse.json(data[0], { status: 200 });
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: number } }
) {
  const supabase = createServerComponentClient({ cookies });
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { id } = params;

  const { data, error } = await supabase.from("post_tbl").delete().eq("id", id);

  if (error) {
    return NextResponse.json(
      { errorMessage: "Error deleting post: " + error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ data: data?.[0] }, { status: 200 });
}
