import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h2 className="text-4xl font-bold mb-4">404 - Page Not Found</h2>
      <p className="text-white/60 mb-6">The page you are looking for does not exist.</p>
      <Link href="/#home" className="text-accent underline">
        Return Home
      </Link>
    </div>
  );
}
