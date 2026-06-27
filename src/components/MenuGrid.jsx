import { AnimatePresence } from 'framer-motion'
import { PizzaIcon } from 'lucide-react'
import FoodCard from './FoodCard'

export default function MenuGrid({ items, onAdd, cart }) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-edge py-20 text-center">
        <PizzaIcon className="h-10 w-10 text-muted" />
        <p className="mt-3 font-display text-lg">No pizzas match that</p>
        <p className="mt-1 text-sm text-muted">Try a different search or category.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            onAdd={onAdd}
            qtyInCart={cart.find((c) => c.id === item.id)?.qty || 0}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
