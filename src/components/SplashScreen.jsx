import { useEffect, useState } from "react";

/**
 * Minimalist Cinematic 1-100% Counter Splash Screen.
 * Pure giant typography over canvas/background.
 */
export default function SplashScreen({ onFinish }) {
  const [count, setCount] = useState(1);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let current = 1;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 4; // fast dynamic increment
      if (current >= 100) {
        current = 100;
        setCount(100);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 28);

    // Start exit transition after 1100ms
    const timerExit = setTimeout(() => {
      setIsExiting(true);
    }, 1100);

    // Unmount completely after exit animation completes
    const timerFinish = setTimeout(() => {
      onFinish();
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(timerExit);
      clearTimeout(timerFinish);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-bg/95 backdrop-blur-xl transition-all duration-500 ease-in-out ${
        isExiting ? "pointer-events-none opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-96 w-96 rounded-full opacity-20 blur-[120px]"
        style={{ background: "var(--accent)" }}
      />

      {/* Giant Minimalist Typography Counter */}
      <div className="relative z-10 flex items-baseline font-mono select-none">
        <span className="text-[72px] font-extrabold tracking-tighter text-text sm:text-[96px] md:text-[120px] lg:text-[140px] leading-none drop-shadow-2xl">
          {count}
        </span>
        <span className="text-3xl font-bold tracking-normal text-accent sm:text-4xl md:text-5xl lg:text-6xl ml-1 md:ml-2">
          %
        </span>
      </div>
    </div>
  );
}
