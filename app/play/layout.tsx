export default function PlayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 h-[100dvh] w-screen bg-black overflow-hidden isolate">
      {children}
    </div>
  );
}
