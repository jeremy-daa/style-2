"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Project Details" },
  { id: 2, title: "Logistics" },
  { id: 3, title: "Contact" },
];

export default function RequestQuoteForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));
  
  const handleSubmit = () => {
      setIsSubmitted(true);
  }

  return (
    <section id="quote" className="py-24 px-6 flex justify-center bg-zinc-100 dark:bg-zinc-900">
      <Card className="w-full max-w-2xl border-none shadow-2xl overflow-hidden">
        {isSubmitted ? (
             <div className="flex flex-col items-center justify-center py-24 text-center">
                 <div className="h-20 w-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-6">
                     <Check className="h-10 w-10" />
                 </div>
                 <h2 className="text-3xl font-bold">Request Received!</h2>
                 <p className="mt-4 text-muted-foreground max-w-md">
                     We'll get back to you within 24 hours. Check your email for a confirmation.
                 </p>
                 <Button className="mt-8" onClick={() => {setIsSubmitted(false); setCurrentStep(1);}}>
                     Start New Request
                 </Button>
             </div>
        ) : (
        <>
            <div className="bg-zinc-900 text-white p-8">
            <h2 className="text-2xl font-bold">Request a Quote</h2>
            <p className="text-zinc-400">Tell us about your production.</p>

            {/* Progress Bar */}
            <div className="mt-8 relative">
                <div className="absolute top-1/2 left-0 h-1 w-full -translate-y-1/2 bg-zinc-800 rounded-full"></div>
                <div 
                    className="absolute top-1/2 left-0 h-1 -translate-y-1/2 bg-amber-500 rounded-full transition-all duration-300" 
                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                ></div>
                <div className="relative flex justify-between">
                {steps.map((step) => (
                    <div
                    key={step.id}
                    className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors z-10",
                        currentStep >= step.id
                        ? "bg-amber-500 text-black"
                        : "bg-zinc-800 text-zinc-500"
                    )}
                    >
                    {step.id}
                    </div>
                ))}
                </div>
            </div>
            </div>

            <CardContent className="p-8 min-h-[300px]">
            <AnimatePresence mode="wait">
                {currentStep === 1 && (
                <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                >
                    <label className="block text-sm font-medium">Project Name</label>
                    <input type="text" className="w-full rounded-md border p-3 bg-background" placeholder="Documentary: Horn of Africa" />
                    
                    <label className="block text-sm font-medium">Production Type</label>
                    <select className="w-full rounded-md border p-3 bg-background">
                        <option>Documentary</option>
                        <option>Commercial</option>
                        <option>Feature Film</option>
                        <option>Reality TV</option>
                    </select>
                </motion.div>
                )}
                {currentStep === 2 && (
                <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                     className="space-y-4"
                >
                    <label className="block text-sm font-medium">Estimated Dates</label>
                    <input type="text" className="w-full rounded-md border p-3 bg-background" placeholder="October 10 - 24" />

                    <label className="block text-sm font-medium">Services Needed</label>
                    <div className="grid grid-cols-2 gap-2">
                        {["Permits", "Fixer", "Transport", "Security", "Equipment", "Crew"].map(s => (
                            <label key={s} className="flex items-center gap-2 p-3 border rounded-md cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800">
                                <input type="checkbox" className="rounded border-zinc-300" />
                                <span>{s}</span>
                            </label>
                        ))}
                    </div>
                </motion.div>
                )}
                {currentStep === 3 && (
                <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                     className="space-y-4"
                >
                    <label className="block text-sm font-medium">Your Name</label>
                    <input type="text" className="w-full rounded-md border p-3 bg-background" placeholder="Alex Producer" />
                    
                    <label className="block text-sm font-medium">Email Address</label>
                    <input type="email" className="w-full rounded-md border p-3 bg-background" placeholder="alex@studio.com" />

                    <label className="block text-sm font-medium">Phone / WhatsApp</label>
                    <input type="tel" className="w-full rounded-md border p-3 bg-background" placeholder="+1 555 0123" />
                </motion.div>
                )}
            </AnimatePresence>
            </CardContent>

            <CardFooter className="flex justify-between p-8 pt-0">
            <Button variant="ghost" onClick={prevStep} disabled={currentStep === 1}>
                Back
            </Button>
            {currentStep < steps.length ? (
                <Button onClick={nextStep} className="bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
                Next Step <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            ) : (
                <Button onClick={handleSubmit} className="bg-amber-500 text-black hover:bg-amber-600">
                Submit Request <Check className="ml-2 h-4 w-4" />
                </Button>
            )}
            </CardFooter>
        </>
        )}
      </Card>
    </section>
  );
}
