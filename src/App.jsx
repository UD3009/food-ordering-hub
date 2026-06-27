import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, ShoppingBag, Pizza } from 'lucide-react'
import { pizzas, categories } from './data'
import MenuGrid from './components/MenuGrid'
import CartSidebar from './components/CartSidebar'
import CheckoutModal from './components/CheckoutModal'

const STORAGE_KEY = 'forno-cart'

export default function App() {
  // Cart state hydrated from localStorage (persistent storage feature)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  // Persist cart on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  // Derived: filtered menu
  const filtered = useMemo(() => {
    return pizzas.filter((p) => {
      const matchesCat = category === 'All' || p.category === category
      const matchesQuery =
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.desc.toLowerCase().includes(query.toLowerCase())
      return matchesCat && matchesQuery
    })
  }, [query, category])

  // Derived totals
  const totalItems = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart])
  const totalPrice = useMemo(() => cart.reduce((n, i) => n + i.qty * i.price, 0), [cart])

  // Cart actions
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }
  const inc = (id) => setCart((p) => p.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)))
  const dec = (id) =>
    setCart((p) =>
      p.flatMap((i) =>
        i.id === id ? (i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : []) : [i]
      )
    )
  const remove = (id) => setCart((p) => p.filter((i) => i.id !== id))

  const handleCheckout = () => {
    setCartOpen(false)
    setCheckoutOpen(true)
  }
  const closeCheckout = () => {
    setCheckoutOpen(false)
    setCart([])
  }

  return (
    <div className="min-h-screen bg-ink">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-edge bg-ink/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2">
            <Pizza className="h-6 w-6 text-ember" />
            <span className="font-display text-xl font-extrabold tracking-tight">Forno</span>
          </div>

          {/* Search */}
          <div className="relative max-w-xs flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pizzas..."
              className="w-full rounded-xl border border-edge bg-panel py-2 pl-9 pr-3 text-sm outline-none placeholder:text-muted focus-visible:border-ember focus-visible:ring-1 focus-visible:ring-ember"
            />
          </div>

          {/* Cart button */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 rounded-xl border border-edge bg-panel px-3 py-2 text-sm font-medium outline-none transition-colors hover:border-ember focus-visible:ring-2 focus-visible:ring-ember"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ember px-1.5 text-[11px] font-bold text-ink"
              >
                {totalItems}
              </motion.span>
            )}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-ember">
          Wood-fired · Naples style
        </p>
        <h1 className="mt-2 max-w-2xl font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl">
          Pizza, ordered the way it should be.
        </h1>
        <p className="mt-3 max-w-lg text-muted">
          Nine pies from our oven. Build your order, watch the total climb, checkout in a tap.
        </p>
      </section>

      {/* Category filter */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ember ${
                category === cat
                  ? 'border-ember bg-ember text-ink'
                  : 'border-edge bg-panel text-muted hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Menu */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <MenuGrid items={filtered} onAdd={addToCart} cart={cart} />
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-4 text-center text-sm text-muted sm:px-6">
        Forno — a WnCC Full Stack LS Week 2 build.
      </footer>

      <CartSidebar
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
        total={totalPrice}
        onCheckout={handleCheckout}
      />
      <CheckoutModal
        open={checkoutOpen}
        onClose={closeCheckout}
        total={totalPrice}
        itemCount={totalItems}
      />
    </div>
  )
}
