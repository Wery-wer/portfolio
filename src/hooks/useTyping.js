import { useState, useEffect } from "react";

/**
 * useTyping — types out `text` then erases it, looping forever.
 *
 * Phases:
 *   typing  → character by character at `typeSpeed` ms
 *   pause   → hold full text for `pauseAfterType` ms
 *   erasing → character by character at `eraseSpeed` ms
 *   gap     → brief wait before next loop at `pauseAfterErase` ms
 *
 * Returns [displayedText, isTypingPhase]
 */
export function useTyping(
  text,
  typeSpeed      = 50,
  pauseAfterType = 1400,
  eraseSpeed     = 30,
  pauseAfterErase = 500,
  startDelay     = 400
) {
  const [displayed, setDisplayed] = useState("");
  const [isTyping,  setIsTyping]  = useState(true);

  useEffect(() => {
    let timeout;
    let phase   = "start";   // start | typing | pause | erasing | gap
    let index   = 0;

    function tick() {
      if (phase === "start") {
        phase = "typing";
        index = 0;
        setIsTyping(true);
        timeout = setTimeout(tick, startDelay);

      } else if (phase === "typing") {
        index++;
        setDisplayed(text.slice(0, index));
        if (index >= text.length) {
          phase = "pause";
          timeout = setTimeout(tick, pauseAfterType);
        } else {
          timeout = setTimeout(tick, typeSpeed);
        }

      } else if (phase === "pause") {
        phase = "erasing";
        setIsTyping(false);
        timeout = setTimeout(tick, 0);

      } else if (phase === "erasing") {
        index--;
        setDisplayed(text.slice(0, index));
        if (index <= 0) {
          phase = "gap";
          timeout = setTimeout(tick, pauseAfterErase);
        } else {
          timeout = setTimeout(tick, eraseSpeed);
        }

      } else if (phase === "gap") {
        phase = "typing";
        index = 0;
        setIsTyping(true);
        timeout = setTimeout(tick, 0);
      }
    }

    timeout = setTimeout(tick, 0);
    return () => clearTimeout(timeout);
  }, [text, typeSpeed, pauseAfterType, eraseSpeed, pauseAfterErase, startDelay]);

  return [displayed, isTyping];
}
