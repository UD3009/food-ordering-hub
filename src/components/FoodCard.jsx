import { motion } from 'framer-motion'
import { Plus, Leaf, Check } from 'lucide-react'
import { useState } from 'react'

export default function FoodCard({ item, onAdd, qtyInCart }) {
  const [pulse, setPulse] = useState(false)

  const handleAdd = () => {
    onAdd(item)
    setPulse(true)
    setTimeout(() => setPulse(false), 600)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-edge bg-panel"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-ink/80 px-2 py-1 text-[11px] font-medium backdrop-blur">
          {item.veg ? (
            <><Leaf className="h-3 w-3 text-green-400" /> Veg</>
          ) : (
            <span className="text-rose-400">Non-veg</span>
          )}
        </span>
        {qtyInCart > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-ember px-2 py-1 text-[11px] font-semibold text-ink">
            {qtyInCart} in cart
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight">{item.name}</h3>
          <span className="font-display text-lg font-bold text-crust">₹{item.price}</span>
        </div>
        <p className="mt-1 text-sm text-muted">{item.desc}</p>

        <button
          onClick={handleAdd}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-ember/10 px-4 py-2.5 text-sm font-semibold text-ember outline-none transition-colors hover:bg-ember hover:text-ink focus-visible:ring-2 focus-visible:ring-ember"
        >
          <motion.span
            animate={pulse ? { scale: [1, 1.3, 1] } : {}}
            className="flex items-center gap-2"
          >
            {pulse ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {pulse ? 'Added' : 'Add to cart'}
          </motion.span>
        </button>
      </div>
    </motion.article>
  )
}
