"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-[#0F172A] flex flex-col items-center justify-center p-6"
        >
          <div className="relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent mb-8"
            />

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-5xl font-bold tracking-[0.3em] mb-2">AKHIL ALLADI</h2>
              <p className="text-sky-400 font-bold tracking-[0.5em] uppercase text-xs md:text-sm">Graphic Designer & Motion Artist</p>
            </motion.div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
              className="h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent mt-8"
            />
          </div>

          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 text-gray-500 text-xs font-mono tracking-widest"
          >
            INITIALIZING CREATIVE ENGINE...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
