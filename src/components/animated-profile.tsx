import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AnimatedProfileProps {
  className?: string;
  imagePath?: string;
}

const AnimatedProfile = ({ className, imagePath = "/assets/profile.png" }: AnimatedProfileProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
      className={cn("relative z-10 w-56 h-56 md:w-80 md:h-80 lg:w-[26rem] lg:h-[26rem] xl:w-[32rem] xl:h-[32rem] max-h-[75vh]", className)}
    >
      <motion.div
        animate={{
          y: [-10, 10, -10],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="w-full h-full relative flex items-center justify-center"
      >
        {/* Glow behind the image */}
        <div className="absolute inset-0 bg-blue-500/20 dark:bg-blue-400/20 rounded-full blur-3xl scale-125" />
        
        {/* The image itself */}
        <div className="relative w-full h-full">
          <Image
            src={imagePath}
            alt="Profile portrait"
            fill
            className="object-contain drop-shadow-[0_0_15px_rgba(0,195,255,0.4)]"
            priority
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AnimatedProfile;
