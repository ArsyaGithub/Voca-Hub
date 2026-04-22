import Image from "next/image";
import { Plus, Users } from "lucide-react";
import { CommunityPost } from "@/lib/type/posts";
import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";
import { useUser } from "@clerk/nextjs";

export function CommunityFeed({ posts }: { posts: CommunityPost[] }) {
  const { user } = useUser();
  return (
    <div className="space-y-6 lg:col-span-2">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 shadow-xl sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/10 sm:h-12 sm:w-12">
            <Users className="h-5 w-5 text-lime-400 sm:h-6 sm:w-6" />
          </div>

          <div className="min-w-0 flex-1">
            <textarea
              placeholder="Apa yang ingin kamu bagikan hari ini?"
              className="min-h-[80px] w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-sm transition-all focus:border-lime-400 focus:outline-none sm:p-4"
              rows={3}
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <button className="flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-2 text-xs font-bold text-zinc-950 shadow-[0_0_15px_rgba(163,230,53,0.2)] transition-all hover:bg-lime-500 active:scale-95 sm:px-6 sm:text-sm">
                <Plus className="h-4 w-4" />
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/60 p-6 text-sm text-zinc-500">
            Belum ada post di komunitas.
          </div>
        ) : (
          posts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-colors hover:border-zinc-700"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Image
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.user.username}`}
                    alt={`${post.user.username} avatar`}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full bg-zinc-800"
                  />
                  <div>
                    <h4 className="text-sm font-bold">{post.user.username}</h4>
                    <p className="text-xs text-zinc-500">
                      {formatDistanceToNow(new Date(post.created_at), {
                        addSuffix: true,
                        locale: id,
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300">{post.content}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
