"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Camera, FileCheck, Plane, ArrowDown } from "lucide-react";

const steps = [
  {
    title: "1. Request a Quote",
    description: "Tell us your shoot dates, locations, and requirements.",
    icon: FileCheck,
  },
  {
    title: "2. Permit Processing",
    description: "We handle all ministry paperwork while you prep.",
    icon: CheckCircle2,
  },
  {
    title: "3. Logistics Setup",
    description: "Vehicles, hotels, and crew are booked and confirmed.",
    icon: Plane,
  },
  {
    title: "4. Scout & Recce",
    description: "Final location checks before the main crew arrives.",
    icon: MapPin,
  },
  {
    title: "5. Shoot Day",
    description: "Smooth production with our fixer on set.",
    icon: Camera,
  },
];

export default function ProcessTimeline() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-white dark:bg-black">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
             <h2 className="text-3xl font-bold md:text-5xl mb-4">
                From Quote to Wrap.
            </h2>
            <p className="text-muted-foreground text-lg">Our proven process for a smooth production.</p>
        </div>
       

        <div className="relative border-l-2 border-zinc-100 dark:border-zinc-800 ml-4 md:ml-12 space-y-12">
          {steps.map((step, index) => (
            <div key={index} className="relative pl-8 md:pl-12 pb-2">
                 {/* Icon Marker */}
                <div className="absolute -left-[17px] top-0 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white dark:border-black bg-amber-500 text-white z-10 shadow-md">
                    <step.icon className="h-4 w-4" />
                </div>
            
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <p className="mt-2 text-muted-foreground max-w-md">{step.description}</p>
                </motion.div>
            </div>
          ))}
          {/* End cap */}
           <div className="absolute -left-[5px] bottom-0 h-3 w-3 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    </section>
  );
}
