export default async function ConversationPage({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}): Promise<React.ReactElement> {
  const { conversationId } = await params;

  return (
    <div>
      <header className="sticky top-0 z-10 border-b border-zinc-800 bg-black/80 px-4 py-3 backdrop-blur">
        <h1 className="text-xl font-bold text-white">Conversation</h1>
        <p className="text-sm text-zinc-500">{conversationId}</p>
      </header>
    </div>
  );
}
