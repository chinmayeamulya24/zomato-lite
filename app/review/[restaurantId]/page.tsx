"use client";

import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

export default function ReviewPage({ params }: { params: Promise<{ restaurantId: string }> }) {
  const { restaurantId } = use(params);
  const router = useRouter();
  const [name, setName] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/restaurants/${restaurantId}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((body) => setName(body.name ?? null))
      .catch(() => setName(null));
  }, [restaurantId]);

  // Frontend validation is kindness: it stops honest mistakes. The backend still checks.
  const canSubmit = rating > 0 && comment.trim() !== "" && !submitting;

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
    <form onSubmit={submit}>
      <p className="text-sm text-muted">Write a review for</p>
      <h1 className="text-2xl font-semibold tracking-tight">{name ?? "…"}</h1>

      <div className="mt-10 flex gap-2" role="radiogroup" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onClick={() => setRating(n)}
            className={`text-3xl leading-none ${n <= rating ? "text-accent" : "text-line"}`}
          >
            ★
          </button>
        ))}
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="How was it?"
        rows={4}
        className="mt-6 w-full rounded-md border border-line bg-white p-3 outline-none focus:border-ink"
      />

      {error && <p className="mt-3 text-sm text-accent">{error}</p>}

      <button
        type="submit"
        disabled={!canSubmit}
        className="mt-6 rounded-md bg-ink px-4 py-2 text-sm text-paper disabled:opacity-30"
      >
        {submitting ? "Submitting…" : "Submit"}
      </button>
    </form>
  );
}
