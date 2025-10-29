"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck, FiShoppingBag } from "react-icons/fi";

interface StickyAddToCartProps {
  fragranceName: string;
  price: string;
}

export const StickyAddToCart = ({
  fragranceName,
  price
}: StickyAddToCartProps) => {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    const timer = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(timer);
  };

  return (
    <>
      <div className="hidden lg:block">
        <div className="sticky top-32 rounded-3xl border border-hh-charcoal/10 bg-white/80 p-6 shadow-2xl backdrop-blur">
          <h4 className="font-serif text-xl text-hh-charcoal">
            {fragranceName}
          </h4>
          <p className="text-sm uppercase tracking-[0.3em] text-hh-charcoal/60">
            Investment
          </p>
          <p className="text-2xl font-semibold text-hh-charcoal">{price}</p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAdd}
            type="button"
            className="focus-ring mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-hh-charcoal px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-hh-purple"
          >
            <FiShoppingBag className="h-5 w-5" aria-hidden />
            Add to Cart
          </motion.button>
          <AnimatePresence>
            {added ? (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-3 flex items-center gap-2 text-xs text-hh-purple"
              >
                <FiCheck aria-hidden />
                Added to your ritual cart
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence>
        {true ? (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="sticky-action fixed inset-x-4 bottom-6 z-40 rounded-full px-6 py-4 text-white shadow-glow-purple lg:hidden"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/70">
                  {fragranceName}
                </p>
                <p className="text-lg font-semibold">{price}</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAdd}
                type="button"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-hh-charcoal"
              >
                <FiShoppingBag className="h-4 w-4" aria-hidden />
                Add
              </motion.button>
            </div>
            <AnimatePresence>
              {added ? (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-2 flex items-center gap-2 text-xs text-white"
                >
                  <FiCheck aria-hidden />
                  Added to your ritual cart
                </motion.p>
              ) : null}
            </AnimatePresence>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
