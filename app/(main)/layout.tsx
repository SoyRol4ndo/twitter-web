export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="flex min-h-screen justify-center bg-black">
      {/* Left sidebar — hidden on mobile, icon-only on md, full on xl */}
      <aside className="hidden w-20 shrink-0 flex-col px-2 py-3 md:flex xl:w-64 xl:px-4">
        {/* Sidebar nav rendered by feature/nav */}
      </aside>

      {/* Main content column */}
      <main className="w-full max-w-[600px] border-x border-zinc-800 pb-16 md:pb-0">
        {children}
      </main>

      {/* Right panel — hidden until lg */}
      <div className="hidden w-80 shrink-0 px-4 py-3 lg:block xl:w-96">
        {/* Search, trends, who to follow */}
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-zinc-800 bg-black py-2 md:hidden">
        {/* Mobile nav icons rendered by feature/nav */}
      </nav>
    </div>
  );
}
