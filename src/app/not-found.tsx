import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-4xl font-semibold">Page not found</h1>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </div>
  );
}
