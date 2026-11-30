import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { HeartIcon } from '../components/icons'
import { ShopHeroBanner } from '../components/ShopHeroBanner'
import { ProductAccordion } from '../components/ProductAccordion'
import { FlowingMenu } from '../components/FlowingMenu'
import type { FlowingMenuItemData } from '../components/FlowingMenu'
import { useShop } from '../context/ShopContext'
import { shopItems } from '../data/shop'
import type { ShopItem } from '../data/shop'
import { FEATURED_ORDER } from '../data/featuredOrder'
import { isPrintOnDemand } from '../data/printOnDemand'
import { DEFAULT_GRID_ZOOM, POD_GRID_ZOOM, gridZoom } from '../data/gridZoom'
import { optimizedSrc, responsiveImage } from '../lib/image'

const SHOP_HEROES = [
  { file: 'hero 1.png' },
  { file: 'IMG_6918 1.png' },
  { file: 'IMG_7336 1.png', y: 11 },
].map(({ file, ...position }) => ({ src: `/hero/${encodeURIComponent(file)}`, alt: 'OD COMPLAINTS Shop', ...position }))

const HIGH_FASHION = /luxury|dior|prada|balenciaga|casablanca|burberry|billionaire|cp company|stüssy|lamborghini|palace|sergio tacchini/i
const JERSEYS = /jersey|trikot|trainingsjacke|tracksuit|fc bayern|lakers/i

const CATEGORIES: { id: string; label: string; match: (item: ShopItem) => boolean }[] = [
  { id: 'all', label: 'All items', match: () => true },
  { id: 'tops', label: 'All tops', match: (i) => /t-shirt|hemd|polo|longsleeve|jersey/i.test(i.category) },
  { id: 'knit', label: 'Hoodies & knit', match: (i) => /hoodie|pullover|strick/i.test(i.category) },
  { id: 'jackets', label: 'Jackets', match: (i) => /jacke/i.test(i.category) },
  { id: 'bottoms', label: 'All bottoms', match: (i) => /hose/i.test(i.category) },
  { id: 'jerseys', label: 'Jerseys', match: (i) => JERSEYS.test(`${i.category} ${i.name}`) },
  { id: 'high-fashion', label: 'High fashion', match: (i) => HIGH_FASHION.test(`${i.category} ${i.name}`) },
  { id: 'vintage', label: 'Vintage', match: (i) => /vintage/i.test(i.category) },
  { id: 'jewelry', label: 'Jewelry', match: (i) => /schmuck/i.test(i.category) },
  { id: 'accessories', label: 'Accessoires', match: (i) => /accessoire|uhr/i.test(i.category) },
]

// One entry per big hover-menu row; one item represents the category
const MENU_CATEGORIES: FlowingMenuItemData[] = ['knit', 'jackets', 'tops', 'bottoms', 'accessories', 'high-fashion']
  .map((id) => {
    const category = CATEGORIES.find((c) => c.id === id)!
    const images = shopItems
      .filter((item) => item.listed !== false && category.match(item))
      .slice(0, 1)
      // Menu tiles are 90×60 px — the smallest variant is plenty.
      .map((item) => optimizedSrc(item.image, 200))
    return images.length ? { id, text: category.label, images } : null
  })
  .filter((entry): entry is FlowingMenuItemData => entry !== null)

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
] as const

type SortValue = (typeof SORT_OPTIONS)[number]['value']

function parsePrice(price: string): number {
  const match = price.match(/[\d.,]+/)
  if (!match) return 0
  return parseFloat(match[0].replace(/\./g, '').replace(',', '.'))
}

const FEATURED_INDEX = new Map(FEATURED_ORDER.map((id, index) => [id, index]))

function featuredPriority(id: string): number {
  return FEATURED_INDEX.get(id) ?? FEATURED_ORDER.length
}

const ITEMS_PER_PAGE = 15

export function ShopPage() {
  const { isFavorite, toggleFavorite, isSoldOut } = useShop()
  const [filterOpen, setFilterOpen] = useState(false)
  const [sort, setSort] = useState<SortValue>('default')
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const filterRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const productsRef = useRef<HTMLElement>(null)
  const scrollToProducts = useRef(false)
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = CATEGORIES.find((c) => c.id === searchParams.get('category')) ?? CATEGORIES[0]

  function selectCategory(id: string) {
    setSearchParams((params) => {
      const next = new URLSearchParams(params)
      if (id === 'all') next.delete('category')
      else next.set('category', id)
      next.delete('page')
      return next
    })
  }

  const sortedItems = useMemo(() => {
    const items = shopItems.filter((item) => item.listed !== false && activeCategory.match(item))
    if (sort === 'price-asc') items.sort((a, b) => parsePrice(a.price) - parsePrice(b.price))
    else if (sort === 'price-desc') items.sort((a, b) => parsePrice(b.price) - parsePrice(a.price))
    else {
      items.sort((a, b) => featuredPriority(a.id) - featuredPriority(b.id))
    }
    return items
  }, [sort, activeCategory])

  const searchedItems = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return sortedItems
    return sortedItems.filter((item) =>
      `${item.name} ${item.category}`.toLowerCase().includes(term),
    )
  }, [sortedItems, query])

  const totalPages = Math.max(1, Math.ceil(searchedItems.length / ITEMS_PER_PAGE))
  const pageParam = Number(searchParams.get('page'))
  const currentPage = Number.isFinite(pageParam) && pageParam >= 1 ? Math.min(Math.floor(pageParam), totalPages) : 1

  const visibleItems = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return searchedItems.slice(start, start + ITEMS_PER_PAGE)
  }, [searchedItems, currentPage])

  function goToPage(page: number, scrollToItems = false) {
    const clamped = Math.min(Math.max(page, 1), totalPages)
    if (scrollToItems && clamped === currentPage) return
    scrollToProducts.current = scrollToItems
    setSearchParams((params) => {
      const next = new URLSearchParams(params)
      if (clamped <= 1) next.delete('page')
      else next.set('page', String(clamped))
      return next
    })
    if (!scrollToItems) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useLayoutEffect(() => {
    if (!scrollToProducts.current) return
    scrollToProducts.current = false
    // Window-only scroll: scrollIntoView() would also shift the Layout's overflow-hidden wrapper.
    const products = productsRef.current
    if (products) window.scrollTo({ top: products.getBoundingClientRect().top + window.scrollY - 16, behavior: 'instant' })
  }, [currentPage])

  useEffect(() => {
    if (pageParam > totalPages) {
      goToPage(totalPages)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalPages])

  const previousQuery = useRef(query)
  useEffect(() => {
    if (previousQuery.current === query) return
    previousQuery.current = query
    goToPage(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  useEffect(() => {
    if (!filterOpen) return
    function handleClick(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setFilterOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [filterOpen])

  useEffect(() => {
    if (!searchOpen) return
    searchInputRef.current?.focus()
    function handleClick(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        if (!query.trim()) setSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [searchOpen, query])

  // Setup scroll reveal animation for all data-reveal elements
  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    revealElements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [visibleItems])


  return (
    <Layout title="Shop | OD COMPLAINTS" description="Limited prints and objects by OD COMPLAINTS, GD.">
      {currentPage === 1 && <ShopHeroBanner slides={SHOP_HEROES} />}

      <section className="border-b border-neutral-800 pb-6 text-left sm:pb-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-3xl font-medium uppercase tracking-widest text-neutral-100">All items</h1>
          <details className="group max-w-md text-left sm:text-right">
            <summary className="cursor-pointer list-none text-[10px] uppercase tracking-widest text-neutral-500 transition-colors hover:text-neutral-300">
              Shipping info
            </summary>
            <p className="mt-2 text-xs leading-6 text-neutral-500">
              Small editions, studies and prints. Shipping within Germany; other destinations on request.
            </p>
          </details>
        </div>
        <nav aria-label="Kategorien" className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          {CATEGORIES.map((category) => {
            const selected = category.id === activeCategory.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => selectCategory(category.id)}
                aria-pressed={selected}
                className={`category-link text-[11px] uppercase tracking-widest transition-colors ${selected ? 'underline underline-offset-4' : ''}`}
              >
                {category.label}
              </button>
            )
          })}
        </nav>
        <p className="mt-4 text-[10px] uppercase tracking-widest text-neutral-500" aria-live="polite">
          {searchedItems.length} {searchedItems.length === 1 ? 'product' : 'products'}
        </p>
      </section>

      <section ref={productsRef} id="products" className="scroll-mt-4 pt-6 text-left sm:pt-8" aria-label="Products">
        <div className="mb-1.5 flex items-center justify-end gap-2 sm:mb-2">
          <div ref={searchRef} className="relative flex items-center">
            {searchOpen ? (
              <div className="flex items-center gap-1.5 border border-neutral-800 px-2.5 py-1.5 transition-colors focus-within:border-neutral-600">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="shrink-0 text-neutral-500">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Artikel suchen…"
                  aria-label="Artikel suchen"
                  className="w-28 bg-transparent text-[11px] uppercase tracking-widest text-neutral-200 placeholder:text-neutral-600 focus:outline-none sm:w-40"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Suche löschen"
                    className="text-neutral-500 transition-colors hover:text-neutral-200"
                  >
                    &times;
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Artikel suchen"
                className="flex items-center gap-1.5 border border-neutral-800 px-3 py-1.5 text-[10px] uppercase tracking-widest text-neutral-400 transition-colors hover:border-neutral-600 hover:text-neutral-200"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                </svg>
                Suche
              </button>
            )}
          </div>
          <div ref={filterRef} className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((open) => !open)}
              aria-expanded={filterOpen}
              aria-haspopup="true"
              className="flex items-center gap-1.5 border border-neutral-800 px-3 py-1.5 text-[10px] uppercase tracking-widest text-neutral-400 transition-colors hover:border-neutral-600 hover:text-neutral-200"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
              </svg>
              Filter
              {sort !== 'default' && <span className="text-accent">(1)</span>}
            </button>

            {filterOpen && (
              <div className="absolute right-0 top-full z-30 mt-2 w-56 border border-neutral-800 bg-neutral-950 p-4 shadow-xl">
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-widest text-neutral-500">Sort by</p>
                  <div className="flex flex-col gap-1">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSort(opt.value)
                          setFilterOpen(false)
                          goToPage(1)
                        }}
                        className={`text-left text-[11px] uppercase tracking-wide transition-colors ${sort === opt.value ? 'text-accent' : 'text-neutral-400 hover:text-neutral-200'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <p className="py-16 text-center text-xs uppercase tracking-widest text-neutral-500">
            Keine Artikel gefunden{query ? ` für „${query}“` : ''}.
          </p>
        ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 md:gap-y-14">
          {visibleItems.map((item) => {
            const favorite = isFavorite(item.id)
            const soldOut = item.availability === 'sold-out' || isSoldOut(item.id)
            return (
              <div key={item.id} className="group relative" data-reveal>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    {...responsiveImage(item.image, '(min-width: 768px) 33vw, 50vw')}
                    alt={`${item.name}, ${item.category}`}
                    width="800"
                    height="1000"
                    loading="lazy"
                    decoding="async"
                    style={{ transform: `scale(${gridZoom[item.id] ?? (isPrintOnDemand(item.id) ? POD_GRID_ZOOM : DEFAULT_GRID_ZOOM)})` }}
                    className={`h-full w-full object-contain ${soldOut ? 'blur-[2px]' : ''}`}
                  />
                  {soldOut && (
                    <span className="absolute left-0 top-0 border border-accent bg-neutral-950 px-2 py-1 text-[10px] uppercase tracking-widest">Sold out</span>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleFavorite(item.id)}
                    aria-pressed={favorite}
                    aria-label={favorite ? `Remove ${item.name} from favorites` : `Add ${item.name} to favorites`}
                    className={`favorite-toggle absolute bottom-2 right-2 z-20 flex h-8 w-8 items-center justify-center transition-colors ${favorite ? 'text-accent drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]' : ''}`}
                  >
                    <HeartIcon filled={favorite} />
                  </button>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3 text-xs uppercase tracking-widest">
                  <h2 className="font-medium text-neutral-100">{item.name}</h2>
                  <p className="shrink-0 text-neutral-400">{item.price}</p>
                </div>
                <p className="mt-1 text-xs text-neutral-300">{item.category}</p>
                <Link to={`/shop/${item.id}`} className="absolute inset-0 z-10">
                  <span className="sr-only">View {item.name}</span>
                </Link>
              </div>
            )
          })}
        </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Seitennavigation" className="mt-12 flex items-center justify-center gap-1 sm:mt-16 sm:gap-2">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1, true)}
              disabled={currentPage <= 1}
              className="border border-neutral-800 px-2 py-1 text-[10px] uppercase tracking-widest text-neutral-300 transition-colors hover:border-neutral-600 sm:px-3 sm:py-2 sm:text-xs hover:text-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Vorherige Seite"
            >
              &larr;
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => goToPage(page, true)}
                aria-current={page === currentPage ? 'page' : undefined}
                className={`min-w-[1.75rem] border px-2 py-1 text-[10px] uppercase tracking-widest transition-colors sm:min-w-[2.5rem] sm:px-3 sm:py-2 sm:text-xs ${
                  page === currentPage
                    ? 'border-accent text-accent'
                    : 'border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-neutral-100'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1, true)}
              disabled={currentPage >= totalPages}
              className="border border-neutral-800 px-2 py-1 text-[10px] uppercase tracking-widest text-neutral-300 transition-colors hover:border-neutral-600 sm:px-3 sm:py-2 sm:text-xs hover:text-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Nächste Seite"
            >
              &rarr;
            </button>
          </nav>
        )}
      </section>

      <h2 className="mt-24 hidden text-center text-2xl tracking-widest sm:text-4xl md:block">Shop by category</h2>

      <section className="relative left-1/2 my-8 hidden h-[420px] w-screen -translate-x-1/2 border-y border-white/10 md:block" aria-label="Kategorien">
        <FlowingMenu
          items={MENU_CATEGORIES}
          onSelect={(id) => {
            selectCategory(id)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
      </section>

      <ProductAccordion />
    </Layout>
  )
}
