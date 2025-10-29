"use client";

import { Fragrance } from "@/data/fragrances";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { FiX } from "react-icons/fi";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface Fragrance360ViewerProps {
  fragrance: Fragrance | null;
  open: boolean;
  onClose: () => void;
}

export const Fragrance360Viewer = ({
  fragrance,
  open,
  onClose
}: Fragrance360ViewerProps) => (
  <Transition show={open} as={Fragment}>
    <Dialog onClose={onClose} className="relative z-50">
      <Transition.Child
        as={Fragment}
        enter="ease-out duration-300"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="ease-in duration-200"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div className="fixed inset-0 bg-black/70 backdrop-blur" />
      </Transition.Child>
      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-black/90 p-6 text-white shadow-2xl">
              <button
                type="button"
                onClick={onClose}
                className="focus-ring absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:border-hh-gold hover:text-hh-gold"
              >
                <span className="sr-only">Close viewer</span>
                <FiX className="h-5 w-5" aria-hidden />
              </button>
              {fragrance ? (
                <div className="space-y-6">
                  <div className="space-y-2 pt-6 text-center">
                    <Dialog.Title className="font-serif text-3xl text-white">
                      {fragrance.name}
                    </Dialog.Title>
                    <p className="text-sm uppercase tracking-[0.35em] text-white/60">
                      360° Experience
                    </p>
                  </div>
                  <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    loop
                    className="[&_.swiper-button-next]:text-white [&_.swiper-button-prev]:text-white [&_.swiper-pagination-bullet-active]:!bg-hh-gold"
                  >
                    {fragrance.view360Assets.map((src, index) => (
                      <SwiperSlide key={`${fragrance.slug}-angle-${index}`}>
                        <div className="relative h-[420px] overflow-hidden rounded-2xl bg-white/5">
                          <Image
                            src={src}
                            alt={`${fragrance.name} angle ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              ) : null}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </div>
    </Dialog>
  </Transition>
);
