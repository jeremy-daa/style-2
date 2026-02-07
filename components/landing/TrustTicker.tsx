"use client";

import { motion } from "framer-motion";

const clients = [
  "Netflix",
  "BBC",
  "National Geographic",
  "Discovery Channel",
  "CNN",
  "Al Jazeera",
  "Vice Media",
  "HBO",
  "Amazon Prime",
  "Disney+",
];

export default function TrustTicker() {
  return (
    <section className="border-y border-zinc-200 bg-white py-8 dark:border-zinc-800 dark:bg-black overflow-hidden relative">
        <div className="flex overflow-hidden mask-fade-sides">
            <motion.div
                className="flex gap-16 pr-16 items-center whitespace-nowrap"
                animate={{ x: "-50%" }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 30, 
                }}
            >
                {[...clients, ...clients, ...clients, ...clients].map((client, index) => (
                    <span
                        key={index}
                        className="text-2xl font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-600 select-none"
                    >
                        {client}
                    </span>
                 ))}
            </motion.div>
        </div>
    </section>
  );
}
