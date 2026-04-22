"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
} from "@/components/ui/drawer";
import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";
import { ArrowUpRight, CalendarDays, Gamepad2, Zap } from "lucide-react";
import { game } from "@/lib/type/games";
import Image from "next/image";

export function GameCard({ game }: { game: game }) {
  const timeAgo = formatDistanceToNow(new Date(game.upload_at), {
    addSuffix: true,
    locale: id,
  });

  const categoryNames = game.categories.map((category) => category.name);
  const primaryCategory = categoryNames[0] ?? "MLBB";
  // Gabungkan semua nama kategori jadi satu string dipisahkan koma
  const allCategories = categoryNames.join(", ");
  const visibleCategories = categoryNames.slice(0, 3);
  const description =
    game.description?.trim() ||
    "Langsung mainkan game ini di browser tanpa download.";

  const content = (
    <div className=" overflow-hidden rounded-[1.4rem] border border-lime-500/20 bg-[#0b0f0c] text-zinc-100 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
      <div className="h-1.5 w-full bg-gradient-to-r from-lime-400 via-emerald-400 to-cyan-400" />
      <div className="space-y-5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.32em] text-lime-300/70">
              Ready to play
            </p>
            <div>
              <h4 className="text-lg font-black tracking-tight text-white">
                {game.title}
              </h4>
              <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                {game.developer}
              </p>
            </div>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-200">
            {primaryCategory}
          </span>
        </div>
        <div className="mt-2 mb-2 grid grid-cols-1 gap-3 text-xs">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-3">
            <span className="mb-2 flex items-center gap-2 text-zinc-500">
              <CalendarDays className="h-3.5 w-3.5 text-lime-300" />
              Post
            </span>
            <p className="font-medium text-zinc-100">{timeAgo}</p>
          </div>
        </div>
        <Button
          asChild
          className="h-11 w-full rounded-xl bg-lime-400 text-zinc-950 hover:bg-lime-300"
        >
          <Link href={`/play/${game.id}`}>Main Sekarang</Link>
        </Button>
      </div>
    </div>
  );

  const CardUI = (
    <Card className="group relative overflow-hidden rounded-[1.6rem] border border-zinc-800/80 bg-[#0a0d0b] p-0 text-zinc-100 shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1.5 hover:border-lime-400/50 hover:shadow-[0_24px_70px_rgba(132,204,22,0.12)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(163,230,53,0.08),transparent_30%,transparent_72%,rgba(34,197,94,0.08))]" />
      <div className="relative h-56 overflow-hidden border-b border-zinc-800/80">
        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_top_right,rgba(163,230,53,0.2),transparent_30%),linear-gradient(to_bottom,rgba(7,10,8,0.08),rgba(7,10,8,0.86))]" />
        <div className="absolute inset-0 z-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:18px_18px] opacity-20 mix-blend-overlay" />
        <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between p-4">
          <span className="rounded-full border border-white/10 bg-black/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-lime-300 backdrop-blur-md">
            Featured
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-[10px] font-medium text-zinc-100 backdrop-blur-md">
            <Gamepad2 className="h-3 w-3 text-lime-300" />
            Instant Play
          </span>
        </div>

        <Image
          src={`http://172.16.17.208:8080${game.thumbnail_url}`}
          alt={game.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-x-0 bottom-0 z-20 p-4">


          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-xl font-black tracking-tight text-white">
                {game.title}
              </h3>
              <p className="truncate text-xs uppercase tracking-[0.22em] text-zinc-300/80">
                {game.developer}
              </p>
            </div>


          </div>
        </div>
      </div>

      <CardContent className="relative space-y-4 p-5">
        <p className="text-sm leading-relaxed text-zinc-400">
          {description}
        </p>

        <div className="flex items-center justify-between border-t border-zinc-800/80 pt-4">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">
              Genre
            </p>
            <p className="font-medium text-zinc-200">{allCategories}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime-300 transition-transform duration-300 group-hover:translate-x-1">
            Play now
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block">
        <HoverCard>
          <HoverCardTrigger asChild>
            <Link href={`/play/${game.id}`}>{CardUI}</Link>
          </HoverCardTrigger>
          <HoverCardContent className="w-80 border-none bg-transparent p-0 shadow-none">
            {content}
          </HoverCardContent>
        </HoverCard>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <Drawer>
          <DrawerTrigger asChild>
            <button className="w-full text-left">{CardUI}</button>
          </DrawerTrigger>
          <DrawerContent className="border-none bg-transparent p-0 shadow-none">
            {content}
          </DrawerContent>
        </Drawer>
      </div>
    </>
  );
}
