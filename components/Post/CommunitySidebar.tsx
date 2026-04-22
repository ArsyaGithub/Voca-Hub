import { Star } from "lucide-react";

type CommunitySidebarProps = {
  topics: string[];
};

export function CommunitySidebar({ topics }: CommunitySidebarProps) {
  return (
    <aside className="hidden space-y-6 lg:block">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h3 className="mb-4 flex items-center gap-2 font-bold">
          <Star className="h-4 w-4 text-lime-400" />
          Trending Topics
        </h3>

        <ul className="space-y-3">
          {topics.map((topic) => (
            <li
              key={topic}
              className="cursor-pointer text-sm text-zinc-400 transition-colors hover:text-lime-400"
            >
              {topic}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-lime-400 p-6">
        <h3 className="mb-2 text-xl font-black text-zinc-950">Punya Ide Game?</h3>
        <p className="mb-4 text-sm text-zinc-900/70">
          Upload sekarang dan biar komunitas yang menilai!
        </p>
        <button className="w-full rounded-xl bg-zinc-950 py-3 text-sm font-bold text-white transition-colors hover:bg-zinc-800">
          Mulai Upload
        </button>
      </div>
    </aside>
  );
}
