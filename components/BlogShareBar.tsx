"use client";

import { FiFacebook, FiLink, FiTwitter } from "react-icons/fi";

interface BlogShareBarProps {
  title: string;
}

export const BlogShareBar = ({ title }: BlogShareBarProps) => {
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch (error) {
        console.warn("Share cancelled", error);
      }
    } else {
      await navigator.clipboard.writeText(url);
      alert("Link copied to clipboard.");
    }
  };

  return (
    <aside
      aria-label="Share this article"
      className="sticky top-32 flex flex-col gap-4 text-hh-charcoal/60"
    >
      <span className="text-xs uppercase tracking-[0.3em]">Share</span>
      <button
        type="button"
        onClick={handleShare}
        className="focus-ring inline-flex items-center justify-center rounded-full border border-hh-charcoal/10 p-3 transition hover:border-hh-purple hover:text-hh-purple"
        aria-label="Copy link"
      >
        <FiLink aria-hidden className="h-4 w-4" />
      </button>
      <a
        href="https://twitter.com/intent/tweet"
        className="focus-ring inline-flex items-center justify-center rounded-full border border-hh-charcoal/10 p-3 transition hover:border-hh-purple hover:text-hh-purple"
        aria-label="Share on Twitter"
      >
        <FiTwitter aria-hidden className="h-4 w-4" />
      </a>
      <a
        href="https://www.facebook.com/sharer.php"
        className="focus-ring inline-flex items-center justify-center rounded-full border border-hh-charcoal/10 p-3 transition hover:border-hh-purple hover:text-hh-purple"
        aria-label="Share on Facebook"
      >
        <FiFacebook aria-hidden className="h-4 w-4" />
      </a>
    </aside>
  );
};
