export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-sm px-6">
        <div className="mb-10 flex justify-center">
          <svg
            viewBox="0 0 24 24"
            className="h-8 w-8 fill-white"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>
        {children}
      </div>
    </div>
  );
}
