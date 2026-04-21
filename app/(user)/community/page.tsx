import React from 'react';
import { Plus, MessageSquare, Heart, Share2, MoreHorizontal, Image, Star, Users } from 'lucide-react';

function CommunityPage() {
  // Data dummy untuk menggambarkan feed
  const posts = [
    {
      id: 1,
      user: "Budi_Gamer",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Budi",
      content: "Baru saja mencoba game 'Tebak Kata Seru' di VocaHub. Sangat membantu buat belajar kosakata baru sambil santai! ⭐⭐⭐⭐⭐",
      time: "2 jam yang lalu",
      likes: 12,
      comments: 5,
      tag: "Review"
    },
    {
      id: 2,
      user: "Siti_Dev",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Siti",
      content: "Ada saran buat kategori game pilihan ganda bertema sejarah? Rencananya mau upload minggu depan nih.",
      time: "5 jam yang lalu",
      likes: 8,
      comments: 12,
      tag: "Diskusi"
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="container max-w-6xl mx-auto px-4 py-12">

        {/* Header Section */}
        <div className="mb-10">
          <h1 className="text-4xl font-black tracking-tight">
            Voca<span className="text-lime-400">Community</span>
          </h1>
          <p className="text-zinc-500 mt-2">Tempat berbagi review, strategi, dan candaan seputar game.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-xl">
              <div className="flex gap-3 sm:gap-4 items-start">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-lime-400/10 flex items-center justify-center shrink-0 border border-lime-400/20">
                  <Users className="w-5 h-5 sm:w-6 h-6 text-lime-400" />
                </div>

                <div className="flex-1 min-w-0"> 
                  <textarea
                    placeholder="Apa yang ingin kamu bagikan hari ini?"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 sm:p-4 text-sm focus:outline-none focus:border-lime-400 transition-all resize-none min-h-[80px]"
                    rows={3}
                  />

                  {/* Footer Card */}
                  <div className="flex flex-wrap items-center justify-between mt-2 gap-3">
                    <div className="flex gap-1 sm:gap-2">
                      <button className="flex items-center gap-1.5 px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-medium text-zinc-400 hover:bg-zinc-800 rounded-lg transition-colors">
                        <Image className="w-3.5 h-3.5 sm:w-4 h-4 text-lime-400" />
                        <span>Photo</span>
                      </button>
                      <button className="flex items-center gap-1.5 px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-medium text-zinc-400 hover:bg-zinc-800 rounded-lg transition-colors">
                        <Star className="w-3.5 h-3.5 sm:w-4 h-4 text-yellow-400" />
                        <span>Review</span>
                      </button>
                    </div>

                    <button className="bg-lime-400 hover:bg-lime-500 text-zinc-950 px-5 sm:px-6 py-2 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all active:scale-95 shadow-[0_0_15px_rgba(163,230,53,0.2)]">
                      <Plus className="w-4 h-4" />
                      Post
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Post Feed */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <img src={post.avatar} alt="avatar" className="w-10 h-10 rounded-full bg-zinc-800" />
                      <div>
                        <h4 className="font-bold text-sm">{post.user}</h4>
                        <p className="text-xs text-zinc-500">{post.time}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] uppercase font-bold rounded-full tracking-wider">
                      {post.tag}
                    </span>
                  </div>

                  <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                    {post.content}
                  </p>

                  <div className="flex items-center gap-6 pt-4 border-t border-zinc-800/50">
                    <button className="flex items-center gap-2 text-zinc-500 hover:text-red-400 transition-colors text-sm">
                      <Heart className="w-4 h-4" /> {post.likes}
                    </button>
                    <button className="flex items-center gap-2 text-zinc-500 hover:text-lime-400 transition-colors text-sm">
                      <MessageSquare className="w-4 h-4" /> {post.comments}
                    </button>
                    <button className="flex items-center gap-2 text-zinc-500 hover:text-blue-400 transition-colors text-sm ml-auto">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar (Right) */}
          <div className="hidden lg:block space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Star className="w-4 h-4 text-lime-400" /> Trending Topics
              </h3>
              <ul className="space-y-3">
                {['#GameEdukasi', '#VocaHubUpdate', '#TebakKata', '#BelajarSeru'].map((tag) => (
                  <li key={tag} className="text-sm text-zinc-400 hover:text-lime-400 cursor-pointer transition-colors">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-lime-400 p-6 rounded-2xl">
              <h3 className="text-zinc-950 font-black text-xl mb-2">Punya Ide Game?</h3>
              <p className="text-zinc-900/70 text-sm mb-4">Upload sekarang dan biar komunitas yang menilai!</p>
              <button className="w-full bg-zinc-950 text-white py-3 rounded-xl font-bold text-sm hover:bg-zinc-800 transition-colors">
                Mulai Upload
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CommunityPage;