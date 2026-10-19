import { useState, useEffect } from "react";
import { useTheme } from "./hooks/useTheme";
import Starfield from "./components/Starfield";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import ScrollProgress from "./components/ScrollProgress";
import StackSection from "./components/StackSection";
import Quote from "./components/Quote";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SplashScreen from "./components/SplashScreen";

/**
 * Root application component.
 * Owns theme state and composes the full page layout.
 */
export default function App() {
  const [theme, setTheme] = useTheme();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      className={`relative min-h-screen bg-bg font-body text-text transition-colors duration-300 ${
        theme === "dark" ? "dark" : ""
      }`}
    >
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <Starfield />
      <ScrollProgress />

      <div className="relative z-10">
        <Nav theme={theme} setTheme={setTheme} />
        <main>
          <Hero />
          <Quote />
          <Work />
          <StackSection />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
