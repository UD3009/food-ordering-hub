import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'

export default function CheckoutModal({ open, onClose, total, itemCount }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        >
          <div onClick={onClose} className="absolute inset-0 bg-ink/80 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 22, stiffness: 320 }}
            className="relative w-full max-w-sm rounded-2xl border border-edge bg-panel p-6 text-center"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 text-muted transition-colors hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 18 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15"
            >
              <CheckCircle2 className="h-9 w-9 text-green-400" />
            </motion.div>
            <h2 className="mt-4 font-display text-2xl font-bold">Order placed</h2>
            <p className="mt-2 text-sm text-muted">
              {itemCount} {itemCount === 1 ? 'pizza' : 'pizzas'} on the way — fired up in the oven.
            </p>
            <div className="mt-4 rounded-xl border border-edge bg-ink/40 px-4 py-3">
              <span className="text-muted">Paid</span>{' '}
              <span className="font-display text-xl font-bold text-crust">₹{total}</span>
            </div>
            <button
              onClick={onClose}
              className="mt-5 w-full rounded-xl bg-ember py-3 font-display font-semibold text-ink outline-none transition-colors hover:bg-ember/90 focus-visible:ring-2 focus-visible:ring-crust"
            >
              Order more
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
