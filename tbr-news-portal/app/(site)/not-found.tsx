import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <span className="text-6xl font-extrabold text-brand">404</span>
      <h1 className="text-2xl font-extrabold mt-4">Page not found</h1>
      <p className="text-gray-500 mt-2 max-w-sm">
        The story you're looking for may have been moved, archived, or never existed.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-brand text-white px-6 py-3 text-sm font-semibold hover:bg-brand-600 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
