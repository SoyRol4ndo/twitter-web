import Link from "next/link";

export default function LandingPage(): React.ReactElement {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="flex w-full max-w-4xl flex-col items-center gap-8 px-6 md:flex-row md:justify-between">
        {/* X Logo */}
        <div className="flex flex-1 justify-center">
          <svg
            viewBox="0 0 24 24"
            className="h-48 w-48 fill-white"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>

        {/* CTA */}
        <div className="flex flex-1 flex-col gap-8">
          <h1 className="text-5xl font-bold text-white md:text-6xl">
            Happening now
          </h1>
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-white">Join today.</h2>
            <Link
              href="/register"
              className="flex h-10 w-72 items-center justify-center rounded-full bg-sky-500 font-bold text-white transition-colors hover:bg-sky-400"
            >
              Create account
            </Link>
            <Link
              href="/login"
              className="flex h-10 w-72 items-center justify-center rounded-full border border-zinc-600 font-bold text-white transition-colors hover:bg-zinc-900"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
