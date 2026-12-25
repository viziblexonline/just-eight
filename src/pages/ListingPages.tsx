import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useCatalog } from '../context/CatalogContext'
import { ProductGrid } from '../components/product/ProductGrid'
import { EmptyState } from '../components/ui/EmptyState'
import { OptimizedImage } from '../components/ui/OptimizedImage'
import type { Audience } from '../types'

function ListingShell({
  eyebrow,
  title,
  blurb,
  children,
}: {
  eyebrow: string
  title: string
  blurb: string
  children: ReactNode
}) {
  return (
    <div className="container-je py-10 md:py-16">
      <p className="text-[11px] uppercase tracking-[0.2em] text-mute">{eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">
        {blurb}
      </p>
      <div className="mt-10">{children}</div>
    </div>
  )
}

export function NewArrivalsPage() {
  const { products, loading } = useCatalog()
  const list = products
    .filter((p) => p.newArrival)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
  const shown =
    list.length > 0
      ? list
      : [...products].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )

  return (
    <ListingShell
      eyebrow="Just in"
      title="New Arrivals"
      blurb="The latest Just Eight pieces for men, women, and kids."
    >
      {loading ? (
        <p className="text-sm text-mute">Loading new arrivals…</p>
      ) : (
        <ProductGrid products={shown} />
      )}
    </ListingShell>
  )
}

export function SalePage() {
  const { products, loading } = useCatalog()
  const saleItems = products.filter((p) => typeof p.salePrice === 'number')

  return (
    <ListingShell
      eyebrow="Offers"
      title="Sale"
      blurb={
        saleItems.length
          ? 'Marked-down styles while stocks last.'
          : 'Every Just Eight piece is already £8. Browse the full wardrobe below.'
      }
    >
      {loading ? (
        <p className="text-sm text-mute">Loading sale…</p>
      ) : saleItems.length ? (
        <ProductGrid products={saleItems} />
      ) : (
        <ProductGrid products={products} />
      )}
    </ListingShell>
  )
}

const AUDIENCE_META: Record<
  Audience,
  { title: string; blurb: string; image: string }
> = {
  men: {
    title: 'Men',
    blurb: 'Tees, hoodies, jackets, and everyday layers from £8.',
    image:
      'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1600&q=80',
  },
  women: {
    title: 'Women',
    blurb: 'Clean cuts and easy layers for every day, from £8.',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80',
  },
  kids: {
    title: 'Kids',
    blurb: 'The same wardrobe, cut smaller — soft, simple, ready.',
    image:
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1600&q=80',
  },
}

export function AudiencePage({ audience }: { audience: Audience }) {
  const { products, categories, loading } = useCatalog()
  const meta = AUDIENCE_META[audience]
  const list = products.filter((p) => p.audience === audience)
  const used = new Set(list.map((p) => p.category))
  const cats = categories.filter((c) => used.has(c.id))

  return (
    <div>
      <div className="relative h-[42vh] min-h-[280px] overflow-hidden bg-navy">
        <OptimizedImage
          src={meta.image}
          alt=""
          role="hero"
          priority
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
        <div className="container-je absolute inset-x-0 bottom-0 pb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-accent">
            Shop {meta.title}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-snow md:text-5xl">
            {meta.title}
          </h1>
          <p className="mt-3 max-w-xl text-sm text-white/70">{meta.blurb}</p>
        </div>
      </div>

      <div className="container-je py-10 md:py-14">
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/shop?audience=${audience}`}
            className="border border-navy bg-navy px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-accent"
          >
            All {meta.title}
          </Link>
          {cats.map((c) => (
            <Link
              key={c.id}
              to={`/shop?audience=${audience}&category=${c.id}`}
              className="border border-line px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-ink hover:border-navy"
            >
              {c.name}
            </Link>
          ))}
        </div>

        <div className="mt-10">
          {loading ? (
            <p className="text-sm text-mute">Loading {meta.title.toLowerCase()}…</p>
          ) : list.length ? (
            <ProductGrid products={list} />
          ) : (
            <EmptyState
              title={`No ${meta.title.toLowerCase()} pieces yet`}
              description="New stock is added from the admin catalog."
              actionLabel="Browse all"
              actionTo="/shop"
            />
          )}
        </div>
      </div>
    </div>
  )
}

export function CollectionsPage() {
  const { categories, products } = useCatalog()

  return (
    <ListingShell
      eyebrow="Wardrobe"
      title="Collections"
      blurb="Shop by who it’s for, or jump straight into a category."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {(
          [
            ['men', 'Men', '/men'],
            ['women', 'Women', '/women'],
            ['kids', 'Kids', '/kids'],
          ] as const
        ).map(([id, label, to]) => (
          <Link
            key={id}
            to={to}
            className="border border-line p-6 transition-colors hover:border-navy"
          >
            <p className="text-[11px] uppercase tracking-[0.16em] text-mute">
              Audience
            </p>
            <h2 className="mt-2 text-2xl font-medium">{label}</h2>
            <p className="mt-2 text-sm text-mute">
              {products.filter((p) => p.audience === id).length} pieces
            </p>
          </Link>
        ))}
      </div>

      <h2 className="mt-14 text-xl font-medium uppercase tracking-[0.12em]">
        Shop by category
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/shop?category=${c.id}`}
            className="group relative aspect-[3/4] overflow-hidden bg-mist"
          >
            <OptimizedImage
              src={c.image}
              alt={c.name}
              role="card"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/25" />
            <p className="absolute inset-x-0 bottom-0 p-4 text-sm uppercase tracking-[0.16em] text-snow">
              {c.name}
            </p>
          </Link>
        ))}
      </div>
    </ListingShell>
  )
}
