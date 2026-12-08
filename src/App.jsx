import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import ClassicStore from './components/ClassicStore';
import InteractiveBoutique from './components/InteractiveBoutique';
import CartDrawer from './components/CartDrawer';
import VersionSwitcher from './components/VersionSwitcher';
import AddedToast from './components/AddedToast';

const pageVariants = {
  initial: { opacity: 0, y: 24, scale: 0.985, filter: 'blur(6px)' },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 160, damping: 24 },
    // Clear the filter once settled so fixed/sticky children behave normally.
    transitionEnd: { filter: 'none' },
  },
  exit: { opacity: 0, y: -16, scale: 0.985, filter: 'blur(6px)', transition: { duration: 0.22 } },
};

export default function App() {
  const [version, setVersion] = useState('interactive');

  const switchVersion = (next) => {
    if (next === version) return;
    setVersion(next);
  };

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <div id="top" className="min-h-screen overflow-x-clip">
          <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
            <motion.div key={version} variants={pageVariants} initial="initial" animate="animate" exit="exit">
              {version === 'classic' ? <ClassicStore /> : <InteractiveBoutique />}
            </motion.div>
          </AnimatePresence>
        </div>
        <AddedToast />
        <CartDrawer />
        <VersionSwitcher version={version} onChange={switchVersion} />
      </CartProvider>
    </MotionConfig>
  );
}
