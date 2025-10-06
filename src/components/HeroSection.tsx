import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  imageUrl: string;
}

export function HeroSection({ title, subtitle, imageUrl }: HeroSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative h-[280px] overflow-hidden rounded-3xl mx-4 mt-4 bg-gradient-to-br from-orange-500 via-red-500 to-red-600"
    >
      <div className="absolute inset-0 bg-black/20" />
      <ImageWithFallback
        src={imageUrl}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
      />
      <div className="relative h-full flex flex-col justify-end p-6 text-white">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="inline-block bg-yellow-400 text-black px-3 py-1 rounded-full mb-3 self-start text-xs"
        >
          🔥 LIMITED TIME OFFER
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-4xl mb-2"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-white/90"
        >
          {subtitle}
        </motion.p>
      </div>
    </motion.div>
  );
}
