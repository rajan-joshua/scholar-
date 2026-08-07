import { useEffect, useRef, useState } from "react";

/**
 * Animates a number from 0 -> value on mount.
 * Usage: const display = useCountUp(92, 1200) -> renders as it climbs to 92
 */
const useCountUp = (value, duration = 1000) => {
  const [display, setDisplay] = useState(0);
  const startRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    startRef.current = null;
    cancelAnimationFrame(frameRef.current);

    const step = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / duration, 1);
      // ease-out-cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frameRef.current = requestAnimationFrame(step);
    };

    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [value, duration]);

  return display;
};

export default useCountUp;
