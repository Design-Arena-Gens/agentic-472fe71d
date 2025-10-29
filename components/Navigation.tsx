/* eslint-disable jsx-a11y/anchor-is-valid */
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import classNames from "classnames";

const navLinks = [
  { href: "#shop", label: "Shop" },
  { href: "#about", label: "About" },
  { href: "#story", label: "Our Story" },
  { href: "#ingredients", label: "Ingredients" },
  { href: "#blog", label: "Blog" }
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: index * 0.08 }
    })
  };

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <motion.nav
        aria-label="Primary Navigation"
        className={classNames(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-6 py-4 transition-colors duration-500",
          isScrolled ? "glass shadow-2xl" : "bg-transparent"
        )}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link
          href="/"
          className="text-xl font-serif tracking-[0.4em] uppercase text-white drop-shadow focus-ring"
          aria-label="H&H Fragrances Home"
        >
          H&H
        </Link>
        <button
          type="button"
          className="focus-ring lg:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Open navigation menu</span>
          <svg
            className="h-6 w-6 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
        <div className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-8 text-sm font-medium uppercase tracking-[0.25em] text-white">
            {navLinks.map((link, index) => (
              <motion.li
                key={link.href}
                initial="hidden"
                animate="visible"
                custom={index}
                variants={linkVariants}
              >
                <a
                  href={link.href}
                  className="focus-ring transition-colors hover:text-hh-gold"
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
          </ul>
          <button
            type="button"
            className="focus-ring group flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-hh-gold hover:text-hh-gold"
            aria-label="Search fragrances"
          >
            <FiSearch className="h-5 w-5" />
          </button>
        </div>
      </motion.nav>
      <motion.div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        className={classNames(
          "lg:hidden",
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        initial={false}
        animate={{
          opacity: isMenuOpen ? 1 : 0
        }}
      >
        <div
          className={classNames(
            "mt-4 mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl border border-white/20 bg-black/80 px-6 py-8 text-white backdrop-blur"
          )}
        >
          <ul className="flex flex-col gap-4 text-base uppercase tracking-[0.3em]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block focus-ring py-2 transition-colors hover:text-hh-gold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="focus-ring flex items-center justify-between rounded-full border border-white/40 px-4 py-3 text-white transition hover:border-hh-gold hover:text-hh-gold"
            aria-label="Search fragrances"
          >
            <span className="text-sm uppercase tracking-[0.25em]">
              Search
            </span>
            <FiSearch className="h-5 w-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
