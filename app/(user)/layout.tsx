'use client'

import Link from 'next/link'
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton
} from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger
} from '@/components/ui/sheet'
import { Menu } from 'lucide-react'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-[#09090b]/80 backdrop-blur">
        <div className="container mx-auto max-w-6xl px-4 flex h-16 items-center justify-between">
          
          {/* LEFT */}
          <div className="flex items-center gap-6">
            <Link href="/" className="text-xl font-bold tracking-tight">
              Voca<span className="text-lime-400">Hub</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-6 text-sm font-medium text-zinc-400">
              <Link href="/all-games">Explore</Link>
              <Link href="#">Trending</Link>
              <Link href="/upload-game">Upload</Link>
              <Link href="/community">Community</Link>
            </nav>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">
            {/* Desktop Auth */}
            <div className="hidden md:flex items-center gap-4">
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <Button variant="ghost">Log in</Button>
                </SignInButton>

                <SignUpButton mode="modal">
                  <Button variant="outline">Sign up</Button>
                </SignUpButton>
              </Show>

              <Show when="signed-in">
                <UserButton />
              </Show>
            </div>

            {/* Mobile Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <button className="md:hidden text-zinc-200">
                  <Menu size={24} />
                </button>
              </SheetTrigger>

              <SheetContent side="right" className="bg-[#09090b] border-zinc-800">
                <div className="flex flex-col gap-6 mt-6">
                  
                  {/* Nav */}
                  <nav className="flex flex-col gap-4 text-sm text-zinc-300">
                    <Link href="/all-games">Explore</Link>
                    <Link href="#">Trending</Link>
                    <Link href="/upload-game">Upload</Link>
                    <Link href="/community">Community</Link>
                  </nav>

                  {/* Auth */}
                  <div className="flex flex-col gap-2">
                    <Show when="signed-out">
                      <SignInButton mode="modal">
                        <Button variant="ghost" className="w-full">Log in</Button>
                      </SignInButton>

                      <SignUpButton mode="modal">
                        <Button variant="outline" className="w-full">Sign up</Button>
                      </SignUpButton>
                    </Show>

                    <Show when="signed-in">
                      <UserButton />
                    </Show>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </>
  )
}