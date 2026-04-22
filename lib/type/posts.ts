export type CommunityPost = {
  id: number;
  user_id: number;
  content: string;
  created_at: string;
  user: User;
};

export type User = {
  id: number;
  clerk_id: string;
  email: string;
  username: string;
  role: string;
  created_at: string;
};
