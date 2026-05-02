export default async function TweetDetailPage({
  params,
}: {
  params: Promise<{ username: string; tweetId: string }>;
}): Promise<React.ReactElement> {
  const { username, tweetId } = await params;

  return (
    <div>
      <header className="sticky top-0 z-10 border-b border-zinc-800 bg-black/80 px-4 py-3 backdrop-blur">
        <h1 className="text-xl font-bold text-white">Post</h1>
        <p className="text-sm text-zinc-500">
          @{username} / {tweetId}
        </p>
      </header>
    </div>
  );
}
