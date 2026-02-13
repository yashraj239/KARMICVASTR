import Link from "next/link"
import Image from "next/image"
import { products } from "@/lib/products"

export default function RelatedProducts({ current }: { current: string }) {
  return (
    <section className="mt-32">
      <h2 className="text-3xl tracking-[0.3em] mb-12 text-center">
        RELATED PRODUCTS
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {products
          .filter((p) => p.slug !== current)
          .map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`}>
              <div className="group">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={400}
                  height={500}
                  className="rounded-xl group-hover:scale-105 transition"
                />
                <p className="mt-4 tracking-widest text-center">{p.name}</p>
              </div>
            </Link>
          ))}
      </div>
    </section>
  )
}
