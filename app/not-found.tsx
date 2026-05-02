import Link from "next/link";

export default function NotFound(): React.ReactElement {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
      <h1 className="text-2xl font-bold">Hmm...this page doesn&apos;t exist.</h1>
      <p className="text-zinc-500">
        Try searching for something else, or go back to home.
      </p>
      <Link
        href="/home"
        className="mt-4 rounded-full bg-white px-5 py-2 font-bold text-black transition-colors hover:bg-zinc-200"
      >
        Go to Home
      </Link>
    </div>
  );
}
