"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";

type Review = { id: number; rating: number; comment: string; createdAt: string };
type Restaurant = {
  name: string;
  cuisine: string;
  area: string;
  averageRating: number | null;
  totalReviews: number;
  latestReview: Review | null;
  reviews: Review[];
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export default function RestaurantPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [data, setData] = useState<Restaurant | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/restaurants/${id}`, { cache: "no-store" })
      .then(async (res) => {
        const body = await res.json();
        if (!res.ok) setError(body.error);
        else setData(body);
      })
      .catch(() => setError("Could not load this restaurant."));
  }, [id]);

  if (error) return <p className="text-muted">{error}</p>;
  if (!data) return <p className="text-muted">Loading…</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">{data.name}</h1>
      <p className="mt-1 text-sm text-muted">
        {data.cuisine} · {data.area}
      </p>

      {data.totalReviews === 0 ? (
        <div className="mt-12 rounded-md border border-line p-6">
          <p>No reviews yet.</p>
          <p className="mt-1 text-sm text-muted">Be the first to say how it was.</p>
        </div>
      ) : (
        <>
          <div className="mt-10 flex items-baseline gap-3">
            {/* The backend sent this number. We print it as-is. */}
            <span className="text-6xl font-semibold tracking-tight">{data.averageRating}</span>
            <span className="text-sm text-muted">
              stars · {data.totalReviews} {data.totalReviews === 1 ? "review" : "reviews"}
            </span>
          </div>

          {data.latestReview && (
            <section className="mt-10 rounded-md border-l-2 border-accent bg-white px-5 py-4">
              <p className="text-xs uppercase tracking-wider text-accent">Latest review</p>
              <p className="mt-2 text-sm text-muted">
                {data.latestReview.rating} / 5 · {formatDate(data.latestReview.createdAt)}
              </p>
              <p className="mt-1">{data.latestReview.comment}</p>
            </section>
          )}

          {data.reviews.length > 0 && (
            <ul className="mt-8 divide-y divide-line">
              {data.reviews.map((r) => (
                <li key={r.id} className="py-4">
                  <p className="text-sm text-muted">
                    {r.rating} / 5 · {formatDate(r.createdAt)}
                  </p>
                  <p className="mt-1">{r.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <Link
        href={`/review/${id}`}
        className="mt-10 inline-block rounded-md bg-ink px-4 py-2 text-sm text-paper"
      >
        Write a review
      </Link>
    </div>
  );
}
