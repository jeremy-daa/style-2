"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    category: "Permits",
    question: "How long does it take to get a filming permit?",
    answer: "Standard processing takes 3-5 business days. Expedited options are available for urgent shoots.",
  },
  {
    category: "Permits",
    question: "Do I need a special permit for drones?",
    answer: "Yes, drone permits are separate from general filming permits and require clearance from the CAA and security agencies. We handle this entire process.",
  },
  {
    category: "Logistics",
    question: "Can you arrange reliable 4x4 transport?",
    answer: "Absolutely. We have a fleet of maintained Land Cruisers and experienced drivers familiar with remote terrain.",
  },
  {
    category: "Logistics",
    question: "What about customs for equipment?",
    answer: "We assist with ATA Carnets and temporary import bonds to ensure your gear clears customs smoothly upon arrival.",
  },
  {
    category: "Safety",
    question: " is it safe to film in remote regions?",
    answer: "We constantly monitor security situations. For sensitive areas, we provide government liaisons and private security details as required.",
  },
];

export default function FAQSection() {
  const [activeindex, setActiveIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category)))];

  const filteredFaqs = filter === "All" ? faqs : faqs.filter((f) => f.category === filter);

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-3xl font-bold md:text-4xl text-center">
          Common Questions.
        </h2>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                filter === cat
                  ? "bg-amber-500 text-white"
                  : "bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {filteredFaqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden rounded-xl border bg-white dark:bg-black"
              >
                <button
                  onClick={() => setActiveIndex(activeindex === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  {activeindex === index ? (
                    <Minus className="h-5 w-5 text-amber-500" />
                  ) : (
                    <Plus className="h-5 w-5 text-zinc-400" />
                  )}
                </button>
                <AnimatePresence>
                  {activeindex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="border-t px-6 pb-6 pt-2 text-muted-foreground">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
