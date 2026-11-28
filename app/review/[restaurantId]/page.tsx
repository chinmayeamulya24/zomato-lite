"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { AlertIcon, ArrowLeftIcon, MapPinIcon, SendIcon, StarIcon } from "@/components/icons";

const LABELS = ["", "Not good", "Okay", "Good", "Great", "Loved it"];

export default function ReviewPage({ params }: { params: Promise<{ restaurantId: string }> }) {
  const { restaurantId } = use(params);
  const router = useRouter();
  const [place, setPlace] = useState<{ name: string; area: string } | null>(null);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/restaurants/${restaurantId}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((body) => setPlace(body.name ? { name: body.name, area: body.area } : null))
      .catch(() => setPlace(null));
  }, [restaurantId]);

  // Frontend validation is kindness: it stops honest mistakes. The backend still checks.
  const canSubmit = rating > 0 && comment.trim() !== "" && !submitting;
  const shown = hover || rating;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ restaurantId: Number(restaurantId), rating, comment }),
    });
    if (res.ok) {
      router.push(`/restaurant/${restaurantId}`);
      return;
    }
    const body = await res.json().catch(() => ({}));
    setError(body.error ?? null); // show exactly what the backend said
    setSubmitting(false);
  }

  return (
    <div className="space-y-6">
      <Link
        href={`/restaurant/${restaurantId}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to restaurant
      </Link>

      {/* Who you are reviewing */}
      <section className="flex items-center gap-4 rounded-[28px] bg-peach p-4">
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl bg-butter">
          <Image src="/burrito.svg" alt="" fill className="object-contain p-1" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-peach-deep">Write a review for</p>
          <h1 className="mt-0.5 truncate font-display text-2xl font-bold tracking-tight">{place?.name ?? "…"}</h1>
          {place && (
            <p className="mt-0.5 inline-flex items-center gap-1 text-sm text-peach-deep">
              <MapPinIcon className="h-3.5 w-3.5" />
              {place.area}
            </p>
          )}
        </div>
      </section>

      <form onSubmit={submit} className="space-y-6 rounded-[28px] border border-line bg-white p-6">
        {/* Star picker */}
        <div>
          <p className="text-sm font-semibold">How was it?</p>
          <div
            className="mt-3 flex items-center gap-1.5"
            role="radiogroup"
            aria-label="Rating"
            onMouseLeave={() => setHover(0)}
          >
            {[1, 2, 3, 4, 5].map((n) => {
              const on = n <= shown;
              return (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  onClick={() => setRating(n)}
                  onMouseEnter={() => setHover(n)}
                  className={`grid h-12 w-12 place-items-center rounded-2xl transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral ${
                    on ? "scale-105 bg-butter text-coral" : "bg-cream text-coral-soft hover:bg-peach/60"
                  }`}
                >
                  <StarIcon filled={on} className="h-7 w-7" />
                </button>
              );
            })}
          </div>
          <p className="mt-2 h-5 text-sm font-medium text-coral-deep">{LABELS[shown]}</p>
        </div>

        {/* Comment */}
        <div>
          <label htmlFor="comment" className="text-sm font-semibold">
            Tell people about it
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What did you order? How was the service?"
            rows={5}
            className="mt-3 w-full resize-none rounded-2xl border border-line bg-cream p-4 leading-relaxed outline-none transition-colors placeholder:text-muted/70 focus:border-coral focus:bg-white"
          />
        </div>

        {error && (
          <p role="alert" className="flex items-start gap-2 rounded-2xl bg-peach px-4 py-3 text-sm text-coral-deep">
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-coral px-5 py-3.5 font-semibold text-white transition-colors hover:bg-coral-deep disabled:cursor-not-allowed disabled:bg-coral-soft"
        >
          <SendIcon className="h-4 w-4" />
          {submitting ? "Submitting…" : "Submit review"}
        </button>
      </form>
    </div>
  );
}
