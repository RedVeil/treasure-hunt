import "server-only";

import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url)
  const table = searchParams.get("table")
  const keyParams = searchParams.get("keys")
  const valueParams = searchParams.get("values")

  if (!table || !keyParams || !valueParams) {
    return NextResponse.json(
      { error: "Search Param missing" },
      { status: 500 }
    );
  }

  const keys = keyParams.split(",")
  const values = valueParams.split(",")

  if (keys.length !== values.length) {
    return NextResponse.json(
      { error: "Key value mismatch" },
      { status: 500 }
    );
  }

  const toInsert = keys.map((key, i) => { return { [key]: values[i] } })

  console.log({ table, keyParams, valueParams, toInsert })

  try {
    const supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_KEY as string)
    const { data, error } = await supabase
      .from(table)
      .insert(toInsert)
      .select()
    console.log({ data, error })

    return NextResponse.json({ success: true, data });
  } catch (error) {
    const errorDetails = error instanceof Error ? {
      message: error.message,
      stack: error.stack,
      name: error.name,
      cause: error.cause
    } : { error }
    console.error("POST error details:", errorDetails)
    return NextResponse.json(
      { error: "Failed" },
      { status: 500 }
    );
  }
}