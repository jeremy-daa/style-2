"use client";

import { useState, useEffect } from "react";
import { MessageCircle, Mail, Phone, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function ContactRail() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Desktop Rail (Right Side) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="hidden lg:fixed lg:right-6 lg:top-1/2 lg:z-50 lg:flex lg:-translate-y-1/2 lg:flex-col lg:gap-3"
          >
            <TooltipButton icon={MessageCircle} label="WhatsApp" color="bg-green-500" />
            <TooltipButton icon={Mail} label="Email" color="bg-blue-500" />
            <TooltipButton icon={Phone} label="Call" color="bg-zinc-700" />
            <div className="h-px w-full bg-zinc-200 dark:bg-zinc-800 my-1" />
            <TooltipButton icon={FileText} label="Get Quote" color="bg-amber-500 text-black" />
          </motion.div>

          {/* Mobile Bottom Bar */}
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t bg-white p-3 shadow-lg dark:bg-zinc-950 dark:border-zinc-800 lg:hidden"
          >
             <Button variant="ghost" size="icon" className="flex-col gap-1 h-auto py-1">
                <MessageCircle className="h-5 w-5" />
                <span className="text-[10px]">WhatsApp</span>
             </Button>
             <Button variant="ghost" size="icon" className="flex-col gap-1 h-auto py-1">
                <Mail className="h-5 w-5" />
                <span className="text-[10px]">Email</span>
             </Button>
              <Button className="bg-amber-500 text-black hover:bg-amber-600 rounded-full px-6">
                 Request Quote
             </Button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function TooltipButton({ icon: Icon, label, color }: { icon: any, label: string, color: string }) {
    return (
        <div className="group relative flex items-center justify-end">
            <span className="absolute right-full mr-2 rounded bg-black px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 whitespace-nowrap">
                {label}
            </span>
            <button className={cn("flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-110", color)}>
                <Icon className="h-5 w-5" />
            </button>
        </div>
    )
}
