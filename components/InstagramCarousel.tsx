"use client";

import { instagramPosts } from "@/data/instagram";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { FiInstagram } from "react-icons/fi";
import "swiper/css";
import "swiper/css/pagination";

export const InstagramCarousel = () => (
  <section
    id="instagram"
    className="relative overflow-hidden rounded-3xl border border-hh-charcoal/10 bg-white/70 p-8 shadow-2xl backdrop-blur"
  >
    <div className="absolute -top-32 left-10 h-64 w-64 rounded-full bg-hh-gold/20 blur-3xl" />
    <div className="relative mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="space-y-2">
        <h2 className="font-serif text-3xl text-hh-charcoal">
          Moments from our Atelier
        </h2>
        <p className="text-sm leading-relaxed text-hh-charcoal/80">
          Follow @hhfragrances on Instagram for behind-the-scenes blending
          sessions, ingredient harvests, and styling inspiration from our
          global muses.
        </p>
      </div>
      <Link
        href="https://instagram.com"
        className="focus-ring inline-flex items-center gap-2 rounded-full bg-hh-charcoal px-6 py-3 text-xs uppercase tracking-[0.35em] text-white transition hover:bg-hh-purple"
      >
        <FiInstagram className="h-5 w-5" aria-hidden />
        Follow
      </Link>
    </div>
    <Swiper
      slidesPerView={1.2}
      spaceBetween={20}
      breakpoints={{
        640: { slidesPerView: 2.2 },
        1024: { slidesPerView: 3.2 }
      }}
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 5000 }}
      pagination={{ clickable: true }}
      className="[&_.swiper-pagination-bullet-active]:!bg-hh-charcoal"
    >
      {instagramPosts.map((post) => (
        <SwiperSlide key={post.id}>
          <Link
            href={post.href}
            className="focus-ring group block overflow-hidden rounded-3xl border border-hh-charcoal/10 bg-white shadow-xl transition hover:-translate-y-1"
          >
            <div className="relative h-80">
              <Image
                src={post.image}
                alt={post.alt}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  </section>
);
