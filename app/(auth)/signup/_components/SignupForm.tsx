"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function SignupForm({ onFlip }: { onFlip: () => void }) {
  const [error, setError] = useState<string | null | undefined>(null);
  const [pending, setPending] = useState<boolean>(false);
  const router = useRouter();

  async function handleSubmit(e : React.FormEvent<HTMLFormElement>) {

    e.preventDefault();
    setError(null)
    setPending(true);

    try {
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");

    const { error: signUpError } = await authClient.signUp.email({name, email, password});

    setPending(false);

    if(signUpError)
    {
      return setError(signUpError.message);
    }
    router.push('/');
    } finally{
      setPending(false)
    }
  }

  return (
    <section
      className="relative w-full rounded-[20px] border border-line bg-white px-[26px] pt-6 pb-[25px] shadow-[0_1px_2px_rgba(23,21,18,0.04),0_40px_70px_-54px_rgba(23,21,18,0.6)] max-[480px]:px-[19px] max-[480px]:py-[22px]"
      aria-label="Create account"
    >
      <div className="grid grid-cols-2 gap-[9px] max-[480px]:grid-cols-1">
        <button
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[11px] border border-line-2 bg-white text-[0.875rem] font-medium text-ink transition-[background-color,border-color,transform] duration-200 hover:border-ink-3 hover:bg-paper active:translate-y-px"
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="#171512" aria-hidden="true" className="h-4 w-4 flex-none">
            <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.02 3.25 9.28 7.77 10.79.57.1.78-.25.78-.55v-1.94c-3.16.69-3.83-1.52-3.83-1.52-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .96-.31 3.14 1.17a10.9 10.9 0 0 1 2.86-.38c.97 0 1.95.13 2.86.38 2.18-1.48 3.14-1.17 3.14-1.17.62 1.56.23 2.71.11 3 .73.79 1.17 1.8 1.17 3.04 0 4.35-2.65 5.31-5.18 5.59.41.35.78 1.05.78 2.12v3.14c0 .3.2.66.79.55A11.52 11.52 0 0 0 23.5 12.02C23.5 5.74 18.27.5 12 .5Z" />
          </svg>
          GitHub
        </button>
        <button
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[11px] border border-line-2 bg-white text-[0.875rem] font-medium text-ink transition-[background-color,border-color,transform] duration-200 hover:border-ink-3 hover:bg-paper active:translate-y-px"
          type="button"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 flex-none">
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.58v3h3.87c2.27-2.09 3.55-5.17 3.55-8.82Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.96-1.08 7.94-2.91l-3.87-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
            />
          </svg>
          Google
        </button>
      </div>

      <div className="my-[17px] flex items-center gap-3 before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        <span className="font-auth-mono text-[0.625rem] tracking-[0.09em] text-ink-3 uppercase">
          or
        </span>
      </div>

      <form noValidate onSubmit={handleSubmit}>
        <div className="grid gap-1.5">
          <label
            className="text-[0.8125rem] font-medium text-ink-2"
            htmlFor="su-name"
          >
            Name
          </label>
          <div className="relative flex items-center">
            <input
              className="h-[46px] w-full rounded-[11px] border border-line-2 bg-white px-3.5 text-[0.9375rem] tracking-[-0.01em] text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus:border-ink focus:shadow-[0_0_0_3px_rgba(23,21,18,0.06)] focus:outline-none"
              id="su-name"
              name="name"
              type="text"
              placeholder="Your name"
              autoComplete="name"
            />
          </div>
        </div>

        <div className="mt-[13px] grid gap-1.5">
          <label
            className="text-[0.8125rem] font-medium text-ink-2"
            htmlFor="su-email"
          >
            Work email
          </label>
          <div className="relative flex items-center">
            <input
              className="h-[46px] w-full rounded-[11px] border border-line-2 bg-white px-3.5 text-[0.9375rem] tracking-[-0.01em] text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus:border-ink focus:shadow-[0_0_0_3px_rgba(23,21,18,0.06)] focus:outline-none"
              id="su-email"
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
            />
          </div>
        </div>

        <div className="mt-[13px] grid gap-1.5">
          <label
            className="text-[0.8125rem] font-medium text-ink-2"
            htmlFor="su-pass"
          >
            Password
          </label>
          <div className="relative flex items-center">
            <input
              className="h-[46px] w-full rounded-[11px] border border-line-2 bg-white pr-[46px] pl-3.5 text-[0.9375rem] tracking-[-0.01em] text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus:border-ink focus:shadow-[0_0_0_3px_rgba(23,21,18,0.06)] focus:outline-none"
              id="su-pass"
              name="password"
              type="password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
            />
            <button
              className="absolute right-[5px] grid h-9 w-9 cursor-pointer place-items-center rounded-[9px] text-ink-3 transition-colors hover:bg-paper hover:text-ink"
              type="button"
              aria-pressed="false"
              aria-label="Show password"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
                <path
                  d="M1.8 10S4.9 4.6 10 4.6 18.2 10 18.2 10 15.1 15.4 10 15.4 1.8 10 1.8 10Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <circle
                  cx="10"
                  cy="10"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </button>
          </div>
          <div className="mt-2 flex items-center gap-2" aria-hidden="true">
            <div className="flex flex-1 gap-1">
              <i className="h-[3px] flex-1 rounded-[2px] bg-line" />
              <i className="h-[3px] flex-1 rounded-[2px] bg-line" />
              <i className="h-[3px] flex-1 rounded-[2px] bg-line" />
            </div>
            <span className="min-w-[58px] text-right font-auth-mono text-[0.5625rem] tracking-[0.05em] text-ink-3 uppercase max-[480px]:hidden">
              8+ chars
            </span>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-[17px] flex items-start gap-2 rounded-[9px] bg-[rgba(224,144,42,0.10)] px-3 py-2.5 text-[0.8125rem] leading-[1.45] text-amber-ink"
          >
            <span className="mt-[6px] h-[5px] w-[5px] flex-none rounded-full bg-amber" />
            <span>{error}</span>
          </p>
        )}

        <button
          className="group mt-[17px] inline-flex h-[47px] w-full cursor-pointer items-center justify-center gap-2 rounded-[11px] bg-ink text-[0.9375rem] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-[#2b2721] disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={pending}
        >
          Create account
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[13px] w-[13px] transition-transform duration-300 group-hover:translate-x-[3px]">
            <path
              d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </form>

      <p className="mt-[15px] text-center text-[0.8438rem] text-ink-3">
        Already have an account?{" "}
        <button
          className="cursor-pointer border-b border-line-2 bg-transparent p-0 font-medium text-ink transition-colors hover:border-ink"
          type="button"
          onClick={onFlip}
        >
          Sign in
        </button>
      </p>
    </section>
  );
}
