export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}): Promise<React.ReactElement> {
  const { q } = await searchParams;

  return (
    <div>
      <header className="sticky top-0 z-10 border-b border-zinc-800 bg-black/80 px-4 py-3 backdrop-blur">
        <h1 className="text-xl font-bold text-white">Search</h1>
        {q && <p className="text-sm text-zinc-500">Results for: {q}</p>}
      </header>
    </div>
  );
}
