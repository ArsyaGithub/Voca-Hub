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
import { CalendarDays, Trophy } from "lucide-react";
import { game } from "@/lib/type/game";
import Image from "next/image";

export function GameCard({ game }: { game: game }) {
  const timeAgo = formatDistanceToNow(new Date(game.upload_at), {
    addSuffix: true,
    locale: id
  });
  const Content = () => (
    <>
      <div className="h-1.5 w-full bg-gradient-to-r from-lime-500 to-emerald-500" />
      <div className="p-5 space-y-4">
        <p className="text-sm text-zinc-400">{game.description}</p>

        <div className="flex justify-between text-xs text-zinc-500">
          <span className="flex items-center gap-1">
            <CalendarDays className="w-3 h-3" />
            {timeAgo}
          </span>
          <span className="flex items-center gap-1">
            <Trophy className="w-3 h-3" />
            Top 10
          </span>
        </div>

        <Button asChild className="w-full">
          <Link href={`/play/${game.id}`}>Main</Link>
        </Button>
      </div>
    </>
  );

  const CardUI = (
    <Card className="bg-[#121214] border-zinc-800 hover:border-lime-500/40 transition group">
      <div className="h-40 flex items-center justify-center">
        <Image
          src={`http://172.16.17.208:8080${game.thumbnail_url}`}
          alt={game.title}
          width={100}
          height={100}
        />
      </div>
      <CardContent>
        <h3>{game.title}</h3>
        <p className="text-xs text-zinc-500">{game.developer}</p>
        <h4 className="text-xs text-zinc-500">{game.categories.map((c) => c.name).join(", ")}</h4>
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
          <HoverCardContent>
            <Content />
          </HoverCardContent>
        </HoverCard>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <Drawer>
          <DrawerTrigger asChild>
            <button className="w-full text-left">{CardUI}</button>
          </DrawerTrigger>
          <DrawerContent>
            <Content />
          </DrawerContent>
        </Drawer>
      </div>
    </>
  );
}