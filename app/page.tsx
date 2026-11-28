import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function Home() {
  return (
    <Link
      href="/restaurant/1"
      className="group mt-6 block overflow-hidden rounded-[28px] bg-peach transition-transform hover:-translate-y-0.5"
    >
      <div className="relative h-52 bg-gradient-to-b from-butter to-peach">
        <Image src="/burrito.svg" alt="Illustration of a burrito" fill priority className="object-contain p-4" />
      </div>
      <div className="flex items-center justify-between gap-4 px-6 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-peach-deep">Zomato Lite is alive</p>
          <p className="mt-1 font-display text-2xl font-bold tracking-tight">Ludhiana Burrito</p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coral text-white transition-transform group-hover:translate-x-1">
          <ArrowRightIcon className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
}
