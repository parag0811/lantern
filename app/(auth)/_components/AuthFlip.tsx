"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import LoginForm from "../login/_components/LoginForm";
import SignupForm from "../signup/_components/SignupForm";

const HEAD = {
  signin: {
    title: "Log in to Lantern",
    sub: "Pick up where your last question left off.",
  },
  signup: {
    title: "Create your Lantern account",
    sub: "Your first cited answer is two minutes away.",
  },
} as const;

type Face = keyof typeof HEAD;

export default function AuthFlip({ initial }: { initial: Face }) {
  const [face, setFace] = useState<Face>(initial);
  const [shown, setShown] = useState<Face>(initial);
  const [swapping, setSwapping] = useState(false);
  const [height, setHeight] = useState<number>();
  const loginRef = useRef<HTMLDivElement>(null);
  const signupRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const measure = useCallback(() => {
    const el = face === "signin" ? loginRef.current : signupRef.current;
    if (el) setHeight(el.offsetHeight);
  }, [face]);

  useEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const elements = [loginRef.current, signupRef.current].filter(
      (el): el is HTMLDivElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new ResizeObserver(() => measure());
    elements.forEach((el) => observer.observe(el));
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const flip = useCallback(
    (next: Face) => {
      setFace((current) => (current === next ? current : next));
      setSwapping(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        setShown(next);
        setSwapping(false);
      }, 130);
    },
    [],
  );

  const isBack = face === "signup";

  return (
    <div className="flex w-full max-w-[414px] flex-col items-center gap-[18px]">
      <div className="flex w-full flex-col items-center gap-[5px] text-center">
        <h2
          className={`m-0 text-[clamp(1.75rem,3vw,2.05rem)] font-medium leading-[1.06] tracking-[-0.04em] transition-[opacity,transform] duration-[260ms] ease-[cubic-bezier(.16,1,.3,1)] max-[480px]:text-[1.6rem] ${
            swapping ? "translate-y-[5px] opacity-0" : ""
          }`}
        >
          {HEAD[shown].title}
        </h2>
        <p
          className={`m-0 text-[0.9375rem] text-ink-3 transition-[opacity,transform] duration-[260ms] ease-[cubic-bezier(.16,1,.3,1)] ${
            swapping ? "translate-y-[5px] opacity-0" : ""
          }`}
        >
          {HEAD[shown].sub}
        </p>
      </div>

      <div
        className="relative w-full [perspective:2200px] [perspective-origin:50%_42%] transition-[height] duration-[580ms] ease-[cubic-bezier(.66,0,.24,1)]"
        style={{ height }}
      >
        <div
          className={`relative h-full w-full [transform-style:preserve-3d] transition-transform duration-[920ms] ease-[cubic-bezier(.66,0,.24,1)] ${
            isBack ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          <div
            ref={loginRef}
            className="absolute inset-x-0 top-0 [backface-visibility:hidden]"
            inert={isBack}
            aria-hidden={isBack}
          >
            <LoginForm onFlip={() => flip("signup")} />
          </div>

          <div
            ref={signupRef}
            className="absolute inset-x-0 top-0 [transform:rotateY(180deg)] [backface-visibility:hidden]"
            inert={!isBack}
            aria-hidden={!isBack}
          >
            <SignupForm onFlip={() => flip("signin")} />
          </div>
        </div>
      </div>
    </div>
  );
}
