"use client";

import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingSocials from "./FloatingSocials";
import ScrollProgress from "./ScrollProgress";
import BackToTop from "./BackToTop";
import LoadingScreen from "./LoadingScreen";
import CommandMenu from "./CommandMenu";
import { usePathname } from "next/navigation";

export default function PageLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-screen bg-[#0F172A] text-white">
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <FloatingSocials />
      <CommandMenu />

      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {children}
        </motion.main>
      </AnimatePresence>

      <Footer />
      <BackToTop />
    </div>
  );
}
