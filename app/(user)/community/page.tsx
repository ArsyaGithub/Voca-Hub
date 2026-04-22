"use client"; // Pastikan ini client component jika menggunakan hooks
import { useEffect, useState } from "react";
import { CommunityFeed } from "@/components/Post/CommunityFeed";
import { CommunitySidebar } from "@/components/Post/CommunitySidebar";
import { getPosts } from "@/lib/api/community";
import { CommunityPost } from "@/lib/type/posts";


export default function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllPosts = async () => {
      try {
        const { getPosts: fetchFn } = getPosts();
        const data = await fetchFn();
        setPosts(data);
      } catch (error) {
        console.error("Gagal ambil post:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPosts();
  }, []);

const trendingTopics = [
  "#GameEdukasi",
  "#VocaHubUpdate",
  "#TebakKata",
  "#BelajarSeru",
];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-black tracking-tight">
            Voca<span className="text-lime-400">Community</span>
          </h1>
          <p className="mt-2 text-zinc-500">
            Tempat berbagi review, strategi, dan candaan seputar game.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {loading ? (
            <p className="text-zinc-500">Memuat diskusi...</p>
          ) : (
            <CommunityFeed posts={posts} />
          )}
          <CommunitySidebar topics={trendingTopics} />
        </div>
      </div>
    </div>
  );
}