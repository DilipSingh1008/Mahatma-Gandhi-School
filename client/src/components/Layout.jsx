import { AnimatePresence } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { motion, pageTransition } from "./motionTokens";

const MotionMain = motion.main;

export default function Layout() {
  const location = useLocation();

  return (
    <div className="site-frame">
      <div className="site-glow site-glow-one" aria-hidden="true" />
      <div className="site-glow site-glow-two" aria-hidden="true" />
      <Navbar />
      <AnimatePresence mode="wait">
        <MotionMain
          key={location.pathname}
          className="site-main"
          variants={pageTransition}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <Outlet />
        </MotionMain>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
