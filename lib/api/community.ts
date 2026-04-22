import axiosInstance from "@/lib/axios";
import type { CommunityPost } from "@/lib/type/posts";

export function getPosts() {
  const getPosts = async (): Promise<CommunityPost[]> => {
    const res = await axiosInstance.get("/posts");
    return res.data.data.entries;
  };

  return { getPosts };
}

