import { GameCard } from "./GameCard";
import { game } from "@/lib/type/games";

export function GameSection({ games }: { games: game[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {games.map((g) => (
        <GameCard key={g.id} game={g} />
      ))}
    </div>
  );
}