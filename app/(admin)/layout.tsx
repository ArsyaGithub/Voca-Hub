export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <main className="min-h-screen bg-zinc-950 text-zinc-100">{children}</main>
}
