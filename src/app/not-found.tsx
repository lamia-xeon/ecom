import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-lux flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 text-6xl md:text-8xl">
        Lost the <em className="text-forest">thread.</em>
      </h1>
      <p className="mt-5 max-w-md text-stone">The page you&apos;re looking for has moved or never existed. Try the shop, or search for what you need.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary">Back home</Link>
        <Link href="/shop/" className="btn-outline">Shop all</Link>
      </div>
    </div>
  );
}
