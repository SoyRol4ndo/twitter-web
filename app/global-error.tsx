"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): React.ReactElement {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white antialiased">
        <h1 className="text-2xl font-bold">Something went wrong.</h1>
        <button
          onClick={reset}
          className="rounded-full bg-white px-5 py-2 font-bold text-black transition-colors hover:bg-zinc-200"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
