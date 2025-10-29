"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactPayload } from "@/lib/contact";
import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { motion } from "framer-motion";

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export const ContactSection = () => {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactPayload>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      newsletter: false,
      recaptchaToken: ""
    }
  });

  const onSubmit = async (data: ContactPayload) => {
    if (!recaptchaToken) {
      setStatus("error");
      setMessage("Please complete the reCAPTCHA challenge.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, recaptchaToken })
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setStatus("error");
        setMessage(
          result?.message ||
            "We could not submit your request. Please try again shortly."
        );
        return;
      }
      setStatus("success");
      setMessage(result.message);
      reset();
      setRecaptchaToken(null);
    } catch (error) {
      console.error(error);
      setStatus("error");
      setMessage(
        "There was a network error while submitting your request. Please retry."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden rounded-3xl border border-hh-charcoal/10 bg-gradient-to-br from-white via-hh-off-white to-hh-gold/20 p-10 shadow-2xl backdrop-blur"
    >
      <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-hh-gold/30 blur-3xl" />
      <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="font-serif text-3xl text-hh-charcoal">
            Concierge Consultation
          </h2>
          <p className="text-sm leading-relaxed text-hh-charcoal/80">
            Our fragrance concierge will curate bespoke recommendations,
            arrange sampling appointments, or assist with private gifting
            experiences. Send us a note and we will respond within 24 hours.
          </p>
          <ul className="space-y-3 text-sm text-hh-charcoal/80">
            <li>
              <strong className="uppercase tracking-[0.3em] text-hh-charcoal">
                Location:
              </strong>{" "}
              88 Rue de la Parfumerie, Paris & 70 Mercer Street, NYC
            </li>
            <li>
              <strong className="uppercase tracking-[0.3em] text-hh-charcoal">
                Hours:
              </strong>{" "}
              Monday–Saturday 10:00–19:00 CET | Virtual consultations worldwide
            </li>
            <li>
              <strong className="uppercase tracking-[0.3em] text-hh-charcoal">
                Telephone:
              </strong>{" "}
              +33 1 86 22 45 10
            </li>
          </ul>
          <div className="rounded-3xl border border-hh-charcoal/10 bg-white/80 p-6 shadow-xl">
            <p className="text-sm leading-relaxed text-hh-charcoal">
              Prefer to speak to us in person? Reserve an atelier visit with our
              perfumers or arrange a private scenting for your guests.
            </p>
          </div>
        </motion.div>
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4 rounded-3xl border border-hh-charcoal/10 bg-white/90 p-6 shadow-2xl"
          noValidate
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              <span className="uppercase tracking-[0.3em] text-hh-charcoal">
                Name
              </span>
              <input
                type="text"
                {...register("name")}
                className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
              />
              {errors.name ? (
                <p className="text-xs text-red-600">{errors.name.message}</p>
              ) : null}
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="uppercase tracking-[0.3em] text-hh-charcoal">
                Email
              </span>
              <input
                type="email"
                {...register("email")}
                className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
              />
              {errors.email ? (
                <p className="text-xs text-red-600">{errors.email.message}</p>
              ) : null}
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm">
            <span className="uppercase tracking-[0.3em] text-hh-charcoal">
              Subject
            </span>
            <input
              type="text"
              {...register("subject")}
              className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
            />
            {errors.subject ? (
              <p className="text-xs text-red-600">{errors.subject.message}</p>
            ) : null}
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <span className="uppercase tracking-[0.3em] text-hh-charcoal">
              Message
            </span>
            <textarea
              rows={5}
              {...register("message")}
              className="focus-ring rounded-2xl border border-hh-charcoal/20 bg-white px-4 py-3 text-sm"
            />
            {errors.message ? (
              <p className="text-xs text-red-600">{errors.message.message}</p>
            ) : null}
          </label>
          <label className="flex items-center gap-2 text-xs text-hh-charcoal">
            <input
              type="checkbox"
              {...register("newsletter")}
              className="h-4 w-4 border-hh-charcoal text-hh-purple focus:ring-hh-purple"
            />
            Please add me to the H&H Fragrances private member circle.
          </label>
          <div className="space-y-2">
            {siteKey ? (
              <ReCAPTCHA
                sitekey={siteKey}
                onChange={(token) => setRecaptchaToken(token)}
              />
            ) : (
              <p className="text-xs text-red-600">
                Missing reCAPTCHA site key. Provide NEXT_PUBLIC_RECAPTCHA_SITE_KEY.
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="focus-ring inline-flex w-full items-center justify-center rounded-full bg-hh-charcoal px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-hh-purple disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Sending..." : "Send request"}
          </button>
          {status !== "idle" && message ? (
            <p
              role="status"
              className={
                status === "success"
                  ? "text-sm text-green-700"
                  : "text-sm text-red-600"
              }
            >
              {message}
            </p>
          ) : null}
        </motion.form>
      </div>
    </section>
  );
};
