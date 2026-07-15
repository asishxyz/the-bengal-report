"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <span className="text-5xl font-extrabold text-brand">Oops</span>
      <h1 className="text-2xl font-extrabold mt-4">Something went wrong</h1>
      <p className="text-gray-500 mt-2 max-w-sm">
        We hit an unexpected error loading this page. Please try again.
      </p>
      <button
        onClick={reset}
        className="mt-6 rounded-full bg-brand text-white px-6 py-3 text-sm font-semibold hover:bg-brand-600 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
