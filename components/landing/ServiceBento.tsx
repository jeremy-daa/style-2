"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Filming Permits",
    description: "Expedited processing for government & regional permits.",
    image: "/public/img/service-1.webp", 
    color: "bg-blue-500/10",
    link: "/filming-permits-ethiopia",
    fact: "Turnaround: 3-5 Days",
    cols: "col-span-1 lg:col-span-2",
  },
  {
    title: "Logistics",
    description: "Vehicles, hotels, and domestic travel coordination.",
    image: "/public/img/service-2.webp",
    color: "bg-amber-500/10",
    link: "/production-logistics-ethiopia",
    fact: "4x4 Fleet Available",
    cols: "col-span-1",
  },
  {
    title: "Equipment Import",
    description: "Hassle-free ATA Carnet & customs clearance.",
    image: "/public/img/service-3.webp",
    color: "bg-purple-500/10",
    link: "/customs-clearance-film-equipment-ethiopia",
    fact: "Airport Pickup VIP",
    cols: "col-span-1",
  },
  {
    title: "Location Scouting",
    description: "Find the perfect backdrop for your story.",
    image: "/public/img/hero-poster.webp", // Using hero poster as placeholder if needed
    color: "bg-emerald-500/10",
    link: "/location-scouting-ethiopia",
    fact: "Nationwide Access",
    cols: "col-span-1 lg:col-span-2",
  },
];

export default function ServiceBento() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="mb-12 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Interactive Offer Catalog.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need for a successful shoot, organized and ready.
          </p>
        </div>
        <a href="/services" className="group flex items-center gap-2 font-semibold text-amber-600 hover:text-amber-500">
          View All Services <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-[300px]">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className={cn(
              "group relative overflow-hidden rounded-3xl border bg-white dark:bg-black p-6 transition-all hover:shadow-2xl",
              service.cols
            )}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Background Hover Effect */}
            <div className={cn("absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100", service.color)} />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="flex justify-between items-start">
                   <div className="h-12 w-12 rounded-full border bg-background flex items-center justify-center">
                        <ArrowUpRight className="h-5 w-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                   </div>
                   {/* Quick Fact Tag */}
                   <div className="opacity-0 min-w-max translate-x-4 px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-xs font-medium backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                       {service.fact}
                   </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <p className="mt-2 text-muted-foreground transition-colors group-hover:text-foreground">
                  {service.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
