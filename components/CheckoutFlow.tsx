"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { formatCurrency } from "@/lib/utils";
import classNames from "classnames";
import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";

type CheckoutStep = 0 | 1 | 2 | 3;

interface CheckoutFormValues {
  email: string;
  phone: string;
  guestCheckout: boolean;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  shippingNotes: string;
  paymentMethod: "stripe" | "paypal";
  agreeTerms: boolean;
}

const cartItems = [
  {
    name: "Midnight Serenade Parfum",
    size: "50ml",
    price: 320
  },
  {
    name: "Aurora Tea Rose Eau de Parfum",
    size: "30ml",
    price: 210
  }
];

const stepLabels = [
  "Contact",
  "Shipping",
  "Payment",
  "Review"
] as const;

export const CheckoutFlow = () => {
  const [step, setStep] = useState<CheckoutStep>(0);
  const [isComplete, setIsComplete] = useState(false);
  const addressRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<CheckoutFormValues>({
    defaultValues: {
      email: "",
      phone: "",
      guestCheckout: true,
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
      shippingNotes: "",
      paymentMethod: "stripe",
      agreeTerms: false
    }
  });

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
    const shipping = subtotal > 300 ? 0 : 25;
    const taxes = subtotal * 0.08;
    return {
      subtotal,
      shipping,
      taxes,
      total: subtotal + shipping + taxes
    };
  }, []);

  useEffect(() => {
    if (!addressRef.current) return;
    if (typeof window === "undefined") return;
    if (!("google" in window)) return;

    const autocomplete = new window.google.maps.places.Autocomplete(
      addressRef.current,
      {
        types: ["address"]
      }
    );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (!place.address_components) return;
      const components =
        place.address_components.reduce<Record<string, string>>((acc, comp) => {
          if (comp.types.includes("locality")) acc.city = comp.long_name;
          if (comp.types.includes("administrative_area_level_1"))
            acc.state = comp.short_name;
          if (comp.types.includes("postal_code"))
            acc.postalCode = comp.long_name;
          if (comp.types.includes("country")) acc.country = comp.long_name;
          return acc;
        }, {});

      if (components.city) {
        const cityInput = document.querySelector<HTMLInputElement>(
          'input[name="city"]'
        );
        if (cityInput) cityInput.value = components.city;
      }
      if (components.state) {
        const stateInput = document.querySelector<HTMLInputElement>(
          'input[name="state"]'
        );
        if (stateInput) stateInput.value = components.state;
      }
      if (components.postalCode) {
        const postalInput = document.querySelector<HTMLInputElement>(
          'input[name="postalCode"]'
        );
        if (postalInput) postalInput.value = components.postalCode;
      }
      if (components.country) {
        const countryInput = document.querySelector<HTMLInputElement>(
          'input[name="country"]'
        );
        if (countryInput) countryInput.value = components.country;
      }
    });

    return () => {
      window.google.maps.event.clearInstanceListeners(autocomplete);
    };
  }, []);

  const onSubmit = (values: CheckoutFormValues) => {
    console.info("Checkout submission", values);
    setIsComplete(true);
  };

  const stepValid = () => {
    if (step === 0) {
      return Boolean(watch("email") && watch("firstName") && watch("lastName"));
    }
    if (step === 1) {
      return Boolean(
        watch("address") &&
          watch("city") &&
          watch("postalCode") &&
          watch("country")
      );
    }
    if (step === 2) {
      return watch("agreeTerms");
    }
    return true;
  };

  return (
    <div className="bg-hh-off-white">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <header className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-hh-purple">
            Seamless checkout
          </p>
          <h1 className="font-serif text-4xl text-hh-charcoal">
            Complete Your Ritual
          </h1>
        </header>
        <div className="mb-12 grid gap-6 md:grid-cols-4">
          {stepLabels.map((label, index) => {
            const isActive = step === index;
            const isCompleted = step > index || isComplete;
            return (
              <div
                key={label}
                className={classNames(
                  "flex flex-col items-center gap-2 rounded-3xl border px-4 py-4 text-center transition",
                  isActive
                    ? "border-hh-purple bg-hh-purple/10 text-hh-purple"
                    : "border-hh-charcoal/10 bg-white/80 text-hh-charcoal"
                )}
              >
                <span
                  className={classNames(
                    "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold",
                    isCompleted
                      ? "border-hh-gold bg-hh-gold text-hh-charcoal"
                      : "border-current"
                  )}
                  aria-hidden
                >
                  {isCompleted ? <FiCheck /> : index + 1}
                </span>
                <span className="text-xs uppercase tracking-[0.3em]">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
        <form
          className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="space-y-6">
            {step === 0 ? (
              <motion.section
                key="step-1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-hh-charcoal/10 bg-white/80 p-8 shadow-xl"
              >
                <h2 className="font-serif text-2xl text-hh-charcoal">
                  Contact Information
                </h2>
                <div className="mt-4 space-y-4">
                  <label className="flex flex-col gap-2 text-sm">
                    Email Address
                    <input
                      type="email"
                      {...register("email", { required: true })}
                      className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                    />
                    {errors.email ? (
                      <span className="text-xs text-red-600">
                        A valid email is required.
                      </span>
                    ) : null}
                  </label>
                  <label className="flex flex-col gap-2 text-sm">
                    Mobile Phone (for delivery updates)
                    <input
                      type="tel"
                      {...register("phone")}
                      className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                    />
                  </label>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-2 text-sm">
                      First Name
                      <input
                        type="text"
                        {...register("firstName", { required: true })}
                        className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                      />
                    </label>
                    <label className="flex flex-col gap-2 text-sm">
                      Last Name
                      <input
                        type="text"
                        {...register("lastName", { required: true })}
                        className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                      />
                    </label>
                  </div>
                </div>
              </motion.section>
            ) : null}
            {step === 1 ? (
              <motion.section
                key="step-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="rounded-3xl border border-hh-charcoal/10 bg-white/80 p-8 shadow-xl">
                  <h2 className="font-serif text-2xl text-hh-charcoal">
                    Shipping Address
                  </h2>
                  <div className="mt-4 space-y-4">
                    <label className="flex flex-col gap-2 text-sm">
                      Street Address
                      <input
                        type="text"
                        {...register("address", { required: true })}
                        ref={addressRef}
                        className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                      />
                    </label>
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="flex flex-col gap-2 text-sm">
                        City
                        <input
                          type="text"
                          {...register("city", { required: true })}
                          className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                        />
                      </label>
                      <label className="flex flex-col gap-2 text-sm">
                        State / Region
                        <input
                          type="text"
                          {...register("state")}
                          className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                        />
                      </label>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="flex flex-col gap-2 text-sm">
                        Postal Code
                        <input
                          type="text"
                          {...register("postalCode", { required: true })}
                          className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                        />
                      </label>
                      <label className="flex flex-col gap-2 text-sm">
                        Country
                        <input
                          type="text"
                          {...register("country", { required: true })}
                          className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                        />
                      </label>
                    </div>
                    <label className="flex flex-col gap-2 text-sm">
                      Delivery Notes (optional)
                      <textarea
                        rows={3}
                        {...register("shippingNotes")}
                        className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
                      />
                    </label>
                  </div>
                </div>
              </motion.section>
            ) : null}
            {step === 2 ? (
              <motion.section
                key="step-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-hh-charcoal/10 bg-white/80 p-8 shadow-xl"
              >
                <h2 className="font-serif text-2xl text-hh-charcoal">
                  Payment Method
                </h2>
                <div className="mt-4 space-y-4">
                  <label className="flex cursor-pointer items-center gap-4 rounded-3xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm shadow-sm transition hover:border-hh-purple/40">
                    <input
                      type="radio"
                      value="stripe"
                      {...register("paymentMethod")}
                      className="h-4 w-4 border-hh-charcoal text-hh-purple focus:ring-hh-purple"
                    />
                    <span className="flex flex-1 items-center justify-between">
                      <span>Secure card payment (Stripe)</span>
                      <span className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
                        <span className="rounded bg-hh-charcoal px-2 py-1 text-white">
                          Stripe
                        </span>
                        <span className="rounded border border-hh-charcoal/40 px-2 py-1">
                          Apple Pay
                        </span>
                      </span>
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-4 rounded-3xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm shadow-sm transition hover:border-hh-purple/40">
                    <input
                      type="radio"
                      value="paypal"
                      {...register("paymentMethod")}
                      className="h-4 w-4 border-hh-charcoal text-hh-purple focus:ring-hh-purple"
                    />
                    <span className="flex flex-1 items-center justify-between">
                      <span>Checkout with PayPal</span>
                      <span className="rounded bg-[#003087] px-2 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                        PayPal
                      </span>
                    </span>
                  </label>
                  <label className="flex items-center gap-3 text-xs text-hh-charcoal">
                    <input
                      type="checkbox"
                      {...register("agreeTerms")}
                      className="h-4 w-4 border-hh-charcoal text-hh-purple focus:ring-hh-purple"
                    />
                    I confirm that the billing details provided are accurate and
                    I agree to the terms of service.
                  </label>
                </div>
              </motion.section>
            ) : null}
            {step === 3 ? (
              <motion.section
                key="step-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-hh-charcoal/10 bg-white/80 p-8 text-sm shadow-xl"
              >
                <h2 className="font-serif text-2xl text-hh-charcoal">
                  Review & Confirm
                </h2>
                <p className="mt-4 text-hh-charcoal/80">
                  Once confirmed, you will be securely redirected to complete
                  payment with your selected provider.
                </p>
                <div className="mt-6 space-y-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
                      Contact
                    </p>
                    <p>{watch("email")}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
                      Ship to
                    </p>
                    <p>
                      {watch("firstName")} {watch("lastName")}
                    </p>
                    <p>{watch("address")}</p>
                    <p>
                      {watch("city")}, {watch("state")} {watch("postalCode")}
                    </p>
                    <p>{watch("country")}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
                      Delivery Notes
                    </p>
                    <p>{watch("shippingNotes") || "None"}</p>
                  </div>
                </div>
              </motion.section>
            ) : null}
            <div className="flex flex-wrap justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep((prev) => (prev === 0 ? prev : (prev - 1) as CheckoutStep))}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-hh-charcoal/20 px-6 py-3 text-xs uppercase tracking-[0.35em] text-hh-charcoal transition hover:border-hh-purple/40"
                disabled={step === 0}
              >
                <FiArrowLeft aria-hidden className="h-4 w-4" />
                Back
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-hh-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-hh-purple disabled:cursor-not-allowed disabled:opacity-60"
                  onClick={() => setStep((prev) => (prev + 1) as CheckoutStep)}
                  disabled={!stepValid()}
                >
                  Continue
                  <FiArrowRight aria-hidden className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-hh-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-hh-charcoal shadow-glow-gold transition hover:-translate-y-0.5"
                >
                  Confirm & Pay
                  <FiCheck aria-hidden className="h-4 w-4" />
                </button>
              )}
            </div>
            {isComplete ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-hh-purple/20 bg-hh-purple/5 p-6 text-sm text-hh-charcoal"
              >
                <p className="font-semibold text-hh-purple">
                  Merci beaucoup — your order is confirmed.
                </p>
                <p>
                  A confirmation email has been sent to {watch("email")}. Our
                  concierge will share bespoke layering tips within 24 hours.
                </p>
              </motion.div>
            ) : null}
          </div>
          <aside className="space-y-6">
            <section className="rounded-3xl border border-hh-charcoal/10 bg-white/80 p-6 shadow-xl">
              <h2 className="font-serif text-2xl text-hh-charcoal">
                Order Summary
              </h2>
              <ul className="mt-4 space-y-4">
                {cartItems.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between text-sm text-hh-charcoal/80"
                  >
                    <div>
                      <p>{item.name}</p>
                      <p className="text-xs uppercase tracking-[0.3em] text-hh-charcoal/60">
                        {item.size}
                      </p>
                    </div>
                    <span>{formatCurrency(item.price)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-3 text-sm text-hh-charcoal/80">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(totals.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>
                    {totals.shipping === 0
                      ? "Complimentary"
                      : formatCurrency(totals.shipping)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span>{formatCurrency(totals.taxes)}</span>
                </div>
                <div className="flex justify-between border-t border-hh-charcoal/10 pt-3 text-base font-semibold text-hh-charcoal">
                  <span>Total</span>
                  <span>{formatCurrency(totals.total)}</span>
                </div>
              </div>
            </section>
            <section className="rounded-3xl border border-hh-charcoal/10 bg-white/80 p-6 text-sm text-hh-charcoal/80 shadow-xl">
              <h3 className="font-serif text-xl text-hh-charcoal">
                Secure Payment
              </h3>
              <p className="mt-2">
                All transactions are encrypted and processed through PCI DSS
                compliant gateways. We never store your card information.
              </p>
            </section>
          </aside>
        </form>
      </div>
    </div>
  );
};
