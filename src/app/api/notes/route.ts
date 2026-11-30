import { connection } from "next/server";
import { createNoteFromRequest, listNotes } from "@/lib/core/api";
import { getStore } from "@/lib/core/instance";

export async function GET(request: Request) {
  await connection();
  const r = listNotes(getStore(), new URL(request.url).searchParams);
  return Response.json(r.body, { status: r.status });
}

export async function POST(request: Request) {
  const r = await createNoteFromRequest(getStore(), request);
  return Response.json(r.body, { status: r.status });
}
