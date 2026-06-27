import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'

export default function CartSidebar({ open, onClose, cart, onInc, onDec, onRemove, total, onCheckout }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-edge bg-panel"
          >
            <header className="flex items-center justify-between border-b border-edge px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-ember" />
                <h2 className="font-display text-lg font-semibold">Your order</h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close cart"
                className="rounded-lg p-1.5 text-muted outline-none transition-colors hover:bg-edge hover:text-white focus-visible:ring-2 focus-visible:ring-ember"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="scroll-thin flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-muted" />
                  <p className="mt-3 font-display text-lg">Cart is empty</p>
                  <p className="mt-1 text-sm text-muted">Add a pizza to get started.</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence>
                    {cart.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-3 rounded-xl border border-edge bg-ink/40 p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 shrink-0 rounded-lg object-cover"
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium leading-tight">{item.name}</p>
                              <p className="text-sm text-muted">₹{item.price} each</p>
                            </div>
                            <button
                              onClick={() => onRemove(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-muted transition-colors hover:text-rose-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-lg border border-edge">
                              <button
                                onClick={() => onDec(item.id)}
                                aria-label="Decrease quantity"
                                className="p-1.5 text-muted transition-colors hover:text-white"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center text-sm font-semibold tabular-nums">{item.qty}</span>
                              <button
                                onClick={() => onInc(item.id)}
                                aria-label="Increase quantity"
                                className="p-1.5 text-muted transition-colors hover:text-white"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="font-display font-semibold text-crust">
                              ₹{item.price * item.qty}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <footer className="border-t border-edge px-5 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-muted">Total</span>
                  <span className="font-display text-2xl font-bold text-crust">₹{total}</span>
                </div>
                <button
                  onClick={onCheckout}
                  className="w-full rounded-xl bg-ember py-3 font-display font-semibold text-ink outline-none transition-colors hover:bg-ember/90 focus-visible:ring-2 focus-visible:ring-crust"
                >
                  Checkout
                </button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
