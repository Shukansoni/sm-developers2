import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const MouseGlow = () => {
  const outerX = useMotionValue(-500);
  const outerY = useMotionValue(-500);
  const innerX = useMotionValue(-500);
  const innerY = useMotionValue(-500);

  const springConfig = { damping: 28, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(outerX, springConfig);
  const smoothY = useSpring(outerY, springConfig);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      outerX.set(e.clientX);
      outerY.set(e.clientY);
      innerX.set(e.clientX);
      innerY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [outerX, outerY, innerX, innerY]);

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
