import type { NextRequest } from "next/server";
import { normalizeQuery, searchLectures } from "@/features/search/server/searchLectures";

// GET /api/search?q= → { query, lectures }
export async function GET(request: NextRequest) {
  const query = normalizeQuery(request.nextUrl.searchParams.get("q"));
  const lectures = await searchLectures(query);
  return Response.json({ query, lectures });
}
