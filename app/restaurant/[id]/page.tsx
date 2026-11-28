"use client";

import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import {
  CalendarIcon,
  ChatIcon,
  MapPinIcon,
  PencilIcon,
  SparkleIcon,
  StarIcon,
  Stars,
  UtensilsIcon,
} from "@/components/icons";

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
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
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

  if (error) {
    return (
      <div className="mt-10 rounded-3xl bg-peach p-8 text-center">
        <p className="font-display text-xl font-semibold">{error}</p>
        <Link href="/restaurant/1" className="mt-3 inline-block text-sm font-medium text-coral-deep underline underline-offset-4">
          Go to Ludhiana Burrito
        </Link>
      </div>
    );
  }

  if (!data) return <PageSkeleton />;

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="overflow-hidden rounded-[28px] bg-peach">
        <div className="relative h-52 bg-gradient-to-b from-butter to-peach sm:h-60">
          <Image src="/burrito.svg" alt="Illustration of a burrito" fill priority className="object-contain p-4" />
        </div>
        <div className="px-6 pb-6">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{data.name}</h1>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-peach-deep">
              <UtensilsIcon className="h-3.5 w-3.5" />
              {data.cuisine}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-peach-deep">
              <MapPinIcon className="h-3.5 w-3.5" />
              {data.area}
            </span>
          </div>
        </div>
      </section>

      {data.totalReviews === 0 ? (
        <section className="rounded-[28px] bg-lavender p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-lavender-deep">
            <ChatIcon className="h-6 w-6" />
          </span>
          <p className="mt-4 font-display text-xl font-semibold">No reviews yet</p>
          <p className="mt-1 text-sm text-muted">Be the first to tell people how it was.</p>
          <Link
            href={`/review/${id}`}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-coral-deep"
          >
            <PencilIcon className="h-4 w-4" />
            Write the first review
          </Link>
        </section>
      ) : (
        <>
          {/* Rating: the biggest thing on the page */}
          <section className="flex items-center gap-5 rounded-[28px] bg-mint p-6">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white text-coral">
              <StarIcon filled className="h-8 w-8" />
            </span>
            <div>
              <div className="flex items-baseline gap-1.5">
                {/* The backend sent this number. We print it as-is. */}
                <span className="font-display text-6xl font-bold leading-none tracking-tight">{data.averageRating}</span>
                <span className="text-lg font-medium text-mint-deep">/ 5</span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-mint-deep">
                Based on {data.totalReviews} {data.totalReviews === 1 ? "review" : "reviews"}
              </p>
            </div>
          </section>

          {/* Latest review, highlighted */}
          {data.latestReview && (
            <section className="relative rounded-[28px] bg-butter p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-coral-deep">
                <SparkleIcon className="h-3.5 w-3.5" />
                Latest review
              </span>
              <p className="mt-4 font-display text-xl font-semibold leading-snug">
                &ldquo;{data.latestReview.comment}&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <Stars rating={data.latestReview.rating} />
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <CalendarIcon className="h-3.5 w-3.5" />
                  {formatDate(data.latestReview.createdAt)}
                </span>
              </div>
            </section>
          )}

          {/* Older reviews */}
          {data.reviews.length > 0 && (
            <section>
              <h2 className="mb-3 px-1 text-xs font-semibold uppercase tracking-wider text-muted">Earlier reviews</h2>
              <ul className="space-y-3">
                {data.reviews.map((r) => (
                  <li key={r.id} className="group flex gap-4 rounded-3xl border border-line bg-white p-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-lavender text-lavender-deep group-even:bg-mint group-even:text-mint-deep">
                      <ChatIcon className="h-[18px] w-[18px]" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <Stars rating={r.rating} className="h-3.5 w-3.5" />
                        <span className="text-xs text-muted">{formatDate(r.createdAt)}</span>
                      </div>
                      <p className="mt-2 leading-relaxed">{r.comment}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <Link
            href={`/review/${id}`}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-coral px-5 py-3.5 font-semibold text-white transition-colors hover:bg-coral-deep"
          >
            <PencilIcon className="h-4 w-4" />
            Write a review
          </Link>
        </>
      )}
    </div>
  );
}

function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-label="Loading">
      <div className="h-80 rounded-[28px] bg-peach/60" />
      <div className="h-28 rounded-[28px] bg-mint/60" />
      <div className="h-40 rounded-[28px] bg-butter/60" />
    </div>
  );
}
