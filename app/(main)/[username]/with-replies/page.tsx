export default async function ProfileWithRepliesPage({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<React.ReactElement> {
  const { username } = await params;

  return (
    <div>
      <header className="sticky top-0 z-10 border-b border-zinc-800 bg-black/80 px-4 py-3 backdrop-blur">
        <h1 className="text-xl font-bold text-white">@{username} — Replies</h1>
      </header>
    </div>
  );
}
