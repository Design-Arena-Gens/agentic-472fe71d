"use client";

import { getAllFragrances } from "@/lib/fragrance";
import { quizQuestions, QuizAnswers } from "@/lib/quiz";
import { formatCurrency } from "@/lib/utils";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import classNames from "classnames";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { RiSparklingFill } from "react-icons/ri";

const fragrances = getAllFragrances();

const inferRecommendation = (answers: QuizAnswers) => {
  if (!Object.keys(answers).length) {
    return fragrances[0];
  }
  if (answers.mood === "mystery" || answers.occasion === "evening") {
    return fragrances.find((item) => item.slug === "midnight-serenade");
  }
  if (answers.ingredient === "tea-rose" || answers.mood === "fresh") {
    return fragrances.find((item) => item.slug === "aurora-tea-rose");
  }
  return fragrances.find((item) => item.slug === "embers-of-kyoto");
};

export const FragranceFinderQuiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [showResult, setShowResult] = useState(false);

  const question = quizQuestions[currentStep];

  const recommended = useMemo(
    () => (showResult ? inferRecommendation(answers) : null),
    [answers, showResult]
  );

  const handleSelect = (value: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
  };

  const handleNext = () => {
    if (currentStep === quizQuestions.length - 1) {
      setShowResult(true);
      return;
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handlePrevious = () => {
    if (currentStep === 0) return;
    setCurrentStep((prev) => prev - 1);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResult(false);
  };

  return (
    <section
      id="fragrance-finder"
      className="relative overflow-hidden rounded-3xl border border-hh-charcoal/10 bg-gradient-to-br from-white via-hh-off-white to-hh-purple/15 p-8 shadow-2xl backdrop-blur lg:p-12"
      aria-label="Fragrance finder quiz"
    >
      <div className="absolute -top-32 right-10 h-64 w-64 rounded-full bg-hh-purple/20 blur-3xl" />
      <div className="relative space-y-8">
        <header className="md:flex md:items-center md:justify-between">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-hh-charcoal md:text-4xl">
              Fragrance Finder Quiz
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-hh-charcoal/80">
              Answer a few curated questions and our perfumers will recommend
              the composition that aligns with your aromatic mood.
            </p>
          </div>
      <div className="mt-6 flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm uppercase tracking-[0.3em] text-hh-purple shadow-glow-purple md:mt-0">
        <RiSparklingFill className="h-4 w-4" aria-hidden />
            Signature Concierge
          </div>
        </header>

        <div className="flex flex-col gap-10 lg:flex-row">
          <div className="w-full space-y-6 rounded-3xl border border-hh-charcoal/10 bg-white/80 p-6 shadow-xl backdrop-blur">
            <div aria-live="polite" className="space-y-3">
              <div className="text-sm uppercase tracking-[0.3em] text-hh-purple">
                Question {currentStep + 1} of {quizQuestions.length}
              </div>
              <AnimatePresence initial={false} mode="wait">
                <motion.h3
                  key={question.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="font-serif text-2xl text-hh-charcoal"
                >
                  {question.question}
                </motion.h3>
              </AnimatePresence>
            </div>
            <div className="space-y-3">
              {question.options.map((option) => {
                const isSelected = answers[question.id] === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={classNames(
                      "focus-ring flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition",
                      isSelected
                        ? "border-hh-purple bg-hh-purple/10 text-hh-purple shadow-md"
                        : "border-hh-charcoal/20 bg-white hover:border-hh-purple/40"
                    )}
                  >
                    <span className="text-sm font-medium">{option.label}</span>
                    <span
                      aria-hidden
                      className={classNames(
                        "h-4 w-4 rounded-full border",
                        isSelected
                          ? "border-hh-purple bg-hh-purple"
                          : "border-hh-charcoal/30"
                      )}
                    />
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap justify-between gap-3">
              <button
                type="button"
                onClick={handlePrevious}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-hh-charcoal/20 px-5 py-2 text-sm uppercase tracking-[0.3em] text-hh-charcoal transition hover:border-hh-purple/40"
                disabled={currentStep === 0}
              >
                <FiArrowLeft aria-hidden className="h-4 w-4" />
                Back
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-hh-charcoal px-6 py-2 text-sm uppercase tracking-[0.3em] text-white transition hover:bg-hh-purple"
                disabled={!answers[question.id]}
              >
                {currentStep === quizQuestions.length - 1
                  ? "Reveal"
                  : "Continue"}
                <FiArrowRight aria-hidden className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-transparent px-5 py-2 text-xs uppercase tracking-[0.3em] text-hh-purple underline-offset-4 transition hover:underline"
              >
                Restart
              </button>
            </div>
          </div>
          <div className="w-full rounded-3xl border border-hh-charcoal/10 bg-white/70 p-6 shadow-xl backdrop-blur">
            <AnimatePresence initial={false} mode="wait">
              {recommended ? (
                <motion.div
                  key={recommended.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-5"
                >
                  <div className="relative h-64 overflow-hidden rounded-2xl">
                    <Image
                      src={recommended.heroImage}
                      alt={`${recommended.name} fragrance bottle`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 space-y-1 text-white">
                      <span className="text-xs uppercase tracking-[0.3em] text-white/80">
                        Your Match
                      </span>
                      <h4 className="font-serif text-2xl">{recommended.name}</h4>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-hh-charcoal/80">
                    {recommended.story}
                  </p>
                  <div className="flex items-center justify-between rounded-2xl bg-hh-purple/5 p-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-hh-purple">
                        Investment
                      </p>
                      <p className="text-xl font-semibold text-hh-charcoal">
                        {formatCurrency(recommended.price)}
                      </p>
                    </div>
                    <a
                      className="focus-ring inline-flex items-center gap-2 rounded-full bg-hh-gold px-5 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-hh-charcoal shadow-glow-gold transition hover:-translate-y-0.5"
                      href={`/products/${recommended.slug}`}
                    >
                      Discover
                      <FiArrowRight aria-hidden className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full flex-col items-center justify-center gap-4 text-center text-sm text-hh-charcoal/70"
                >
                  Answer the questions to receive a bespoke recommendation.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
