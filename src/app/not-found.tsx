import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center px-4">
      <h1 className="font-display text-4xl sm:text-6xl font-bold text-white mb-4">
        404
      </h1>
      <p className="text-white/80 text-lg mb-8 text-center">
        Page not found. The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="px-8 py-4 bg-gold text-dark font-bold rounded-xl"
      >
        Back to Home
      </Link>
    </div>
  );
}
