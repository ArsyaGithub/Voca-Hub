import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Gamepad2, Blocks, Rocket, BookOpen, Flame, ArrowUp } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full flex-1 flex flex-col pt-0 overflow-x-hidden  ">
      {/* Notification Banner */}
      <div className="w-full border-b border-lime-500/20 bg-lime-500/10 py-2 px-4 shadow-[0_0_15px_rgba(132,204,22,0.1)]">
        <div className="container max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center text-xs font-medium text-lime-400/80 items-center sm:justify-start gap-1.5 sm:gap-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse"></div>
            2,841 players online now
          </div>
          <div className="sm:before:content-['|'] sm:before:mr-4">
            12 new games uploaded today
          </div>
          <div className="text-lime-500/60 text-center sm:text-left sm:before:content-['|'] sm:before:mr-4">
            TRENDING: <span className="text-lime-400/80">Snake Reloaded, Pixel Jump, Tower of Words</span>
          </div>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 pt-20 pb-16">
        {/* Hero Section */}
        <div className="max-w-3xl flex flex-col items-start gap-6 mb-20 relative">
          {/* Subtle background glow effect behind hero */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -z-10 w-96 h-96 bg-lime-500/10 rounded-full blur-[100px] pointer-events-none"></div>

          <Badge variant="outline" className="border-zinc-800 bg-zinc-900/50 text-zinc-300 py-1.5 px-4 font-mono font-normal">
            <div className="w-1.5 h-1.5 rounded-full bg-lime-400 mr-2"></div>
            Community-made browser games
          </Badge>
          
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-zinc-100">
            Play, Create,<br className="hidden sm:block"/>
            & <span className="text-lime-400">Share</span> Games.
          </h1>
          
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl leading-relaxed mt-2">
            VocaHub is where indie developers upload fun, lightweight browser games — and anyone can play instantly. No downloads. No logins required to play.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
            <Link href="/all-games">
            <Button size="lg" className="h-14 px-8 text-base font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 rounded-full w-full sm:w-auto shadow-lg shadow-zinc-900/50">
              Explore Games
            </Button>
            </Link>
            <Link href="/upload-game">
            <Button size="lg" variant="outline" className="h-14 px-8 text-base font-medium border-zinc-800 hover:bg-zinc-800 hover:text-zinc-100 text-zinc-400 rounded-full w-full sm:w-auto bg-transparent">
              Upload Your Game &rarr;
            </Button>
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-y border-zinc-800/60 py-10 mb-20 relative before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-zinc-800/20 before:to-transparent before:-z-10">
          <div className="flex flex-col gap-1">
            <div className="text-3xl sm:text-4xl font-bold text-zinc-100">4,200+</div>
            <div className="text-sm text-zinc-500 font-medium">Games uploaded</div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-3xl sm:text-4xl font-bold text-zinc-100">180K</div>
            <div className="text-sm text-zinc-500 font-medium">Monthly players</div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-3xl sm:text-4xl font-bold text-zinc-100">3,100+</div>
            <div className="text-sm text-zinc-500 font-medium">Developers</div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-3xl sm:text-4xl font-bold text-zinc-100">100%</div>
            <div className="text-sm text-zinc-500 font-medium">Free to play</div>
          </div>
        </div>

        {/* Trending Section */}
        <div className="flex flex-col gap-8 mb-24">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2">
              <Flame className="w-6 h-6 text-orange-500" fill="currentColor" />
              Trending this week
            </h2>
            <Link href="/all-games" className="text-sm font-medium text-lime-400 hover:text-lime-300 transition-colors flex items-center gap-1 group">
              see all <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {['All', 'Puzzle', 'Action', 'Casual', 'Idle', 'Retro'].map((category, i) => (
              <button 
                key={category}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-medium transition-colors border ${
                  i === 0 
                  ? 'bg-zinc-800 border-zinc-700 text-zinc-100' 
                  : 'bg-transparent border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Subtle glow behind cards */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[800px] h-[300px] bg-indigo-500/10 rounded-[100%] blur-[120px] pointer-events-none"></div>
            
            {/* Card 1 */}
            <Card className="bg-[#121214] border-zinc-800/60 overflow-hidden hover:border-lime-500/50 transition-colors group">
              <div className="relative h-44 flex items-center justify-center bg-gradient-to-b from-green-950/30 to-transparent">
                <Badge className="absolute top-3 right-3 bg-lime-400 text-zinc-950 hover:bg-lime-500 font-bold px-2 rounded-sm text-[10px]">HOT</Badge>
                <Gamepad2 className="w-20 h-20 text-lime-400 drop-shadow-[0_0_15px_rgba(163,230,53,0.3)] group-hover:scale-110 transition-transform duration-500" />
              </div>
              <CardContent className="p-5">
                <h3 className="font-bold text-lg text-zinc-100 mb-3">Snake Reloaded</h3>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 rounded-sm font-mono text-xs font-normal border-purple-500/20">retro</Badge>
                    <Badge variant="secondary" className="bg-green-500/10 text-green-400 hover:bg-green-500/20 rounded-sm font-mono text-xs font-normal border-green-500/20">casual</Badge>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono text-right">@pixeldev<br/>12.4K plays</span>
                </div>
              </CardContent>
            </Card>

            {/* Card 2 */}
            <Card className="bg-[#121214] border-zinc-800/60 overflow-hidden hover:border-indigo-500/50 transition-colors group">
              <div className="relative h-44 flex items-center justify-center bg-gradient-to-b from-indigo-950/30 to-transparent">
                <Blocks className="w-20 h-20 text-indigo-400 drop-shadow-[0_0_15px_rgba(129,140,248,0.3)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500" />
              </div>
              <CardContent className="p-5">
                <h3 className="font-bold text-lg text-zinc-100 mb-3">Block Shift</h3>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-sm font-mono text-xs font-normal border-blue-500/20">puzzle</Badge>
                  <span className="text-xs text-zinc-500 font-mono text-right">@codemaker<br/>9.1K plays</span>
                </div>
              </CardContent>
            </Card>

            {/* Card 3 */}
            <Card className="bg-[#121214] border-zinc-800/60 overflow-hidden hover:border-rose-500/50 transition-colors group">
              <div className="relative h-44 flex items-center justify-center bg-gradient-to-b from-rose-950/30 to-transparent">
                <Badge className="absolute top-3 right-3 bg-lime-400 text-zinc-950 hover:bg-lime-500 font-bold px-2 rounded-sm text-[10px]">NEW</Badge>
                <Rocket className="w-20 h-20 text-rose-400 drop-shadow-[0_0_15px_rgba(251,113,133,0.3)] group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500" />
              </div>
              <CardContent className="p-5">
                <h3 className="font-bold text-lg text-zinc-100 mb-3">Orbit Rush</h3>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-sm font-mono text-xs font-normal border-red-500/20">action</Badge>
                  <span className="text-xs text-zinc-500 font-mono text-right">@galactic<br/>7.7K plays</span>
                </div>
              </CardContent>
            </Card>

            {/* Card 4 */}
            <Card className="bg-[#121214] border-zinc-800/60 overflow-hidden hover:border-cyan-500/50 transition-colors group">
              <div className="relative h-44 flex items-center justify-center bg-gradient-to-b from-cyan-950/30 to-transparent">
                <BookOpen className="w-20 h-20 text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:scale-110 transition-transform duration-500" />
              </div>
              <CardContent className="p-5">
                <h3 className="font-bold text-lg text-zinc-100 mb-3">Echo Tales</h3>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-sm font-mono text-xs font-normal border-emerald-500/20">story</Badge>
                  <span className="text-xs text-zinc-500 font-mono text-right">@inkstudio<br/>6.3K plays</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="w-full border border-zinc-800/60 border-dashed rounded-3xl p-8 sm:p-12 bg-zinc-900/20 flex flex-col md:flex-row items-center justify-between gap-8 mb-20 relative overflow-hidden backdrop-blur-sm">
          {/* Subtle gradient box effect inside CTA */}
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-zinc-800/10 to-transparent pointer-events-none"></div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start md:items-center gap-6 md:gap-8 z-10 w-full md:w-auto">
            <div className="w-20 h-20 flex-shrink-0 border border-zinc-700/80 rounded-2xl flex items-center justify-center bg-zinc-900 shadow-xl">
              <ArrowUp className="w-8 h-8 text-zinc-100" />
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100 mb-3">Ship your game to the world.</h2>
              <p className="text-zinc-400 max-w-lg leading-relaxed">
                Upload your HTML5, JavaScript, or browser-based game in minutes. Get instant exposure to thousands of players — totally free.
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto z-10 shrink-0">
            <Link href="/upload-game">
            <Button size="lg" className="h-14 px-8 text-base font-semibold bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-xl">
              Upload a Game
            </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base font-medium border-zinc-700 hover:bg-zinc-800 hover:text-zinc-100 text-zinc-300 rounded-xl bg-transparent">
              Read the Guide
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-800/80 bg-[#09090b] py-8">
        <div className="container max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="text-zinc-500 font-medium">
            Voca<span className="text-lime-400">Hub</span> &copy; 2025
          </div>
          <div className="flex items-center gap-6 text-zinc-500 font-medium">
            <Link href="#" className="hover:text-zinc-300 transition-colors">About</Link>
            <Link href="#" className="hover:text-zinc-300 transition-colors">Contact</Link>
            <Link href="#" className="hover:text-zinc-300 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-zinc-300 transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
