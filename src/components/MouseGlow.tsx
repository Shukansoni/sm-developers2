import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const MouseGlow = () => {
  const [isMobile, setIsMobile] = useState(true);

  const outerX = useMotionValue(-500);
  const outerY = useMotionValue(-500);
  const innerX = useMotionValue(-500);
  const innerY = useMotionValue(-500);

  const springConfig = { damping: 28, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(outerX, springConfig);
  const smoothY = useSpring(outerY, springConfig);

  useEffect(() => {
    const checkDevice = () => {
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.innerWidth < 1024;
      setIsMobile(isTouch || isSmallScreen);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const move = (e: MouseEvent) => {
      outerX.set(e.clientX);
      outerY.set(e.clientY);
      innerX.set(e.clientX);
      innerY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [outerX, outerY, innerX, innerY, isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Outer ambient glow — spring smoothed */}
      <motion.div
        className="mouse-glow-outer pointer-events-none"
        style={{ x: smoothX, y: smoothY, translateX: '-50%', translateY: '-50%' }}
      />
      {/* Inner focused dot — direct */}
      <motion.div
        className="mouse-glow-inner pointer-events-none"
        style={{ x: innerX, y: innerY, translateX: '-50%', translateY: '-50%' }}
      />
    </>
  );
};

export default MouseGlow;
