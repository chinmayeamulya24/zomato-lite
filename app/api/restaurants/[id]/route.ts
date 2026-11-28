import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "Restaurant not found." }, { status: 404 });
  }

  const restaurants = await sql`SELECT name, cuisine, area FROM restaurants WHERE id = ${id}`;
  if (restaurants.length === 0) {
    return NextResponse.json({ error: "Restaurant not found." }, { status: 404 });
  }

  // Computed fresh on every request. Nothing is stored.
  const stats = await sql`
    SELECT ROUND(AVG(rating)::numeric, 1)::float AS "averageRating", COUNT(*)::int AS "totalReviews"
    FROM reviews WHERE restaurant_id = ${id}`;

  // Newest first. The first row is the latest review; the rest are older.
  const all = await sql`
    SELECT id, rating, comment, created_at AS "createdAt"
    FROM reviews WHERE restaurant_id = ${id}
    ORDER BY created_at DESC, id DESC`;

  // With zero reviews AVG is NULL, COUNT is 0, latestReview is null, reviews is [].
  return NextResponse.json({
    ...restaurants[0],
    averageRating: stats[0].averageRating, // null when there are no reviews
    totalReviews: stats[0].totalReviews,
    latestReview: all[0] ?? null,
    reviews: all.slice(1),
  });
}
