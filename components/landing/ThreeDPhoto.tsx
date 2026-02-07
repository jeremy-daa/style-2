"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

export default function ThreeDPhoto({ src, alt }: { src: string; alt: string }) {
  const x = useMotionValue(0.2);
  const y = useMotionValue(-0.1);

  const mouseX = useSpring(x, { stiffness: 50, damping: 10 });
  const mouseY = useSpring(y, { stiffness: 50, damping: 10 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXVal = event.clientX - rect.left;
    const mouseYVal = event.clientY - rect.top;

    const xPct = mouseXVal / width - 0.5;
    const yPct = mouseYVal / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0.2);
    y.set(-0.1);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className="relative aspect-[4/5] w-full rounded-xl overflow-hidden shadow-2xl"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-0 bg-black/10 z-10 pointer-events-none" 
      />
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        style={{ transform: "translateZ(0px)" }}
      />
      {/* Decorative Border or Element */}
      <div 
         style={{ transform: "translateZ(75px)" }}
         className="absolute inset-4 border-2 border-white/30 rounded-lg pointer-events-none"
      />
    </motion.div>
  );
}
