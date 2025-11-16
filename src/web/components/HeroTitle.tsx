import { useEffect, useState } from "react";
import { Heading } from "./catalyst-ui/Heading.tsx";
import { cn } from "../utils/cn.ts";

const REFRESH_MS = 5000;

const POSITIVE_WORDS = [
  "amazing",
  "brilliant",
  "excellent",
  "outstanding",
  "impressive",
  "top-tier",
  "superb",
  "remarkable",
  "stellar",
  "exceptional",
  "sharp",
  "prime",
  "elite",
  "flawless",
  "peak",
];

const lastFivePositiveWords: Array<string> = [];

const getRandomPositiveWord = () => {
  let newWord = POSITIVE_WORDS[0];

  do {
    newWord = POSITIVE_WORDS[Math.floor(Math.random() * POSITIVE_WORDS.length)];
  } while (lastFivePositiveWords.includes(newWord));

  lastFivePositiveWords.push(newWord);

  if (lastFivePositiveWords.length > 5) {
    lastFivePositiveWords.shift();
  }

  return newWord;
};

export const HeroTitle = () => {
  const prefersReducedMotion = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [word, setWord] = useState(getRandomPositiveWord());
  const [animationState, setAnimationState] = useState<"enter" | "exit">("enter");

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const interval = setInterval(() => {
      setAnimationState("exit");

      setTimeout(() => {
        setWord(getRandomPositiveWord());
        setAnimationState("enter");
        // Sync this timeout with the duration-x in the className below
      }, 300);
    }, REFRESH_MS);

    // eslint-disable-next-line consistent-return
    return () => {
      return clearInterval(interval);
    };
  }, [prefersReducedMotion]);

  const className = cn(
    // Sync this duration-x with the timeout in the setTimeout above
    "inline-block transition-all duration-300",
    animationState === "enter" && "opacity-100 translate-y-0",
    animationState === "exit" && "opacity-0 translate-y-3"
  );

  return (
    <Heading className="text-2xl overflow-hidden font-lacquer" level={1} suppressHydrationWarning>
      Our{" "}
      {prefersReducedMotion ? (
        word
      ) : (
        <span aria-label="Positive word to describe our song catalog" aria-live="polite" className={className}>
          {word}
        </span>
      )}{" "}
      song catalog
    </Heading>
  );
};
