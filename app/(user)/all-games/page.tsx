"use client";

import { useEffect, useState } from "react";
import { GameSection } from "@/components/Game/GameSection";
import { useGamesApiPublic } from "@/lib/api/game";
import { game } from "@/lib/type/games";
import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";
export default function Page() {
  const { getGames } = useGamesApiPublic();
  const [games, setGames] = useState<game[]>([]);

  useEffect(() => {
    getGames().then((res) => {
      const mapped = res.map((g: any) => ({
        id: g.id,
        title: g.title,
        developer: g.developer.username,
        description: g.description,
        upload_at: g.upload_at,
        thumbnail_url: g.thumbnail_url,
        categories: g.categories,
      }));

      setGames(mapped);
    });
  }, []);

  return (
    <div className="p-10">
      <GameSection games={games} />
    </div>
  );
}