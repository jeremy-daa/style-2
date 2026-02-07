"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import ThreeDPhoto from "@/components/landing/ThreeDPhoto";

const services = ["Permits", "Logistics", "Security", "Scouting"];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % services.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-[80vh] lg:min-h-[700px] overflow-hidden bg-background">
      <div className="grid h-full w-full lg:grid-cols-2">
         {/* Left: 3D Visual (Previously Right content) */}
         <div className="relative flex items-center justify-center bg-zinc-100 dark:bg-zinc-900 min-h-[500px] lg:h-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 w-full max-w-md"
            >
                <ThreeDPhoto src="/img/on-site.jpg" alt="Production Crew On Site" />
                
                {/* Floating Badge */}
                <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -bottom-6 -right-6 z-20 bg-white dark:bg-black p-4 rounded-xl shadow-xl flex items-center gap-3 max-w-[200px]"
                >
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-xs font-semibold">Active Crew in 4 Regions</p>
                </motion.div>
            </motion.div>

             {/* Background Decoration */}
             <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl" />
             </div>
        </div>

        {/* Right: Content & Quick Actions (Previously Left) */}
        <div className="flex flex-col justify-center px-6 pt-32 pb-16 md:px-16 lg:px-24 lg:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
              We handle your <br />
              <div className="inline-block h-[1.2em] overflow-hidden align-bottom text-amber-500 min-w-[300px]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={services[index]}
                    initial={{ y: "100%", opacity: 0, rotateX: -90 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    exit={{ y: "-100%", opacity: 0, rotateX: 90 }}
                    transition={{
                      type: "spring",
                      stiffness: 100,
                      damping: 10,
                      ease: "easeInOut"
                    }}
                    className="block origin-bottom leading-tight"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    {services[index]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <br />
              in Ethiopia.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground md:text-xl">
              The Fixer's Dashboard. Production support, solved.
            </p>
          </motion.div>

          {/* Quick Action Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="w-full max-w-md border-zinc-200 dark:border-zinc-800 shadow-xl">
              {/* <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  🚀 Start Here
                </CardTitle>
                <CardDescription>
                  Choose your path to get started immediately.
                </CardDescription>
              </CardHeader> */}
              <CardContent className="grid gap-3 mt-6">
                <Button className="w-full justify-between bg-amber-500 text-black hover:bg-amber-600 text-lg py-6">
                  Request a Quote <ArrowRight className="h-5 w-5" />
                </Button>
                 <Button variant="outline" className="w-full justify-between py-6">
                  Quick Permit Check <ArrowRight className="h-4 w-4" />
                </Button>
                <div className="flex gap-3 mt-2">
                    <Button variant="secondary" className="flex-1 gap-2">
                         <MessageCircle className="h-4 w-4" /> WhatsApp
                    </Button>
                    <Button variant="ghost" className="flex-1">
                        Email Us
                    </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
