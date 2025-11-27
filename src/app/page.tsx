import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Derniers logements</h1>
        <Link
          href="/products/new"
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Nouveau produit
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="rounded-xl bg-white shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={p.image || "/placeholder.png"}
              className="w-full h-48 object-cover"
              alt={p.title}
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{p.title}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                {p.description}
              </p>
              <div className="mt-3 flex justify-between text-sm">
                <span className="font-bold">{p.price} MAD</span>
                <span className="text-gray-500">{p.city}</span>
              </div>
            </div>
          </Link>
        ))}

        {products.length === 0 && (
          <p className="text-sm text-gray-500">
            Aucun produit pour l&apos;instant.
          </p>
        )}
      </div>
    </div>
  );
}
