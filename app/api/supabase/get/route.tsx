import "server-only";

import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const table = searchParams.get("table")
  const column = searchParams.get("column")
  const value = searchParams.get("value")

  if (!table) {
    return NextResponse.json(
      { error: "No Table" },
      { status: 500 }
    );
  }

  console.log({ table, column, value })

  if (column) {
    if (!value) {
      return NextResponse.json(
        { error: "No Value" },
        { status: 500 }
      );
    } else {
      try {
        const supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_KEY as string)
        const { data, error } = await supabase
          .from(table)
          .select("*")
          .eq(column, value)
        console.log({ data, error })
        return NextResponse.json({ success: true, data: data });
      } catch (error) {
        const errorDetails = error instanceof Error ? {
          message: error.message,
          stack: error.stack,
          name: error.name,
          cause: error.cause
        } : { error }
        console.error("GET error details:", errorDetails)
        return NextResponse.json(
          { error: "Failed" },
          { status: 500 }
        );
      }
    }
  } else {
    try {
      const supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_KEY as string)
      const { data, error } = await supabase
        .from(table)
        .select("*")
      console.log({ data, error })

      return NextResponse.json({ success: true, data: data });
    } catch (error) {
      const errorDetails = error instanceof Error ? {
        message: error.message,
        stack: error.stack,
        name: error.name,
        cause: error.cause
      } : { error }
      console.error("GET error details:", errorDetails)
      return NextResponse.json(
        { error: "Failed" },
        { status: 500 }
      );
    }
  }
}