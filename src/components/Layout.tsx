import Link from "next/link";
import { PropsWithChildren } from "react";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link href="/" className="font-semibold">Posts Explorer</Link>
          <nav className="ml-auto flex gap-4 text-sm">
            <Link href="/">Home</Link>
            <Link href="/search">Search</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
      <footer className="border-t mt-10">
        <div className="max-w-5xl mx-auto px-4 py-6 text-sm text-gray-500">
          JSONPlaceholder • Axios • React Query • Next.js
        </div>
      </footer>
    </div>
  );
}
