"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#how", label: "MCP" },
  { href: "#how", label: "Pricing" },
];

export default function LandingNav() {
  const [open, setOpen] = useState(false);
  const { data: session } = authClient.useSession();

  return (
    <header className="fixed top-4 left-1/2 z-[100] w-[min(860px,calc(100%-28px))] -translate-x-1/2 max-[760px]:top-2.5">
      <div className="relative flex h-[52px] items-center justify-between gap-3 rounded-full border border-line bg-white/80 pr-1.5 pl-4 shadow-[0_1px_2px_rgba(23,21,18,0.04),0_16px_32px_-26px_rgba(23,21,18,0.5)] backdrop-blur-[18px] backdrop-saturate-150">
        <Link
          href="/"
          className="inline-flex flex-none items-center gap-[7px] rounded-[10px] p-1 text-base font-medium tracking-[-0.03em]"
          aria-label="Lantern, home"
        >
          <svg width={21} height={21} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2.8a6.2 6.2 0 0 0-3.7 11.2c.5.4.8 1 .9 1.6l.1.7h5.4l.1-.7c.1-.6.4-1.2.9-1.6A6.2 6.2 0 0 0 12 2.8Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M9.9 18.1h4.2M10.5 20.6h3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M10.1 9.3 12 11.7l1.9-2.4"
              stroke="#e0902a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>lantern</span>
        </Link>

        <nav
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-6 text-sm font-medium tracking-[-0.01em] max-[940px]:hidden"
          aria-label="Primary"
        >
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="px-0.5 py-1.5 text-ink-2 transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-none items-center gap-1">
          {session ? (
            <Link
              href="/repos"
              className="group inline-flex min-h-10 items-center justify-center gap-[7px] rounded-full border border-transparent bg-ink px-4 text-sm font-medium tracking-[-0.01em] text-white transition-colors duration-200 hover:bg-[#2b2721]"
            >
              Open Lantern
              <svg
                className="transition-transform duration-300 group-hover:translate-x-[3px]"
                width="12"
                height="12"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-2.5 py-[9px] text-sm font-medium text-ink-2 transition-colors duration-200 hover:text-ink max-[940px]:hidden"
              >
                Sign in
              </Link>

              <Link
                href="/signup"
                className="group inline-flex min-h-10 items-center justify-center gap-[7px] rounded-full border border-transparent bg-ink px-4 text-sm font-medium tracking-[-0.01em] text-white transition-colors duration-200 hover:bg-[#2b2721]"
              >
                Get started
                <svg
                  className="transition-transform duration-300 group-hover:translate-x-[3px]"
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full max-[940px]:inline-flex"
          >
            <span className="block h-[1.5px] w-[15px] rounded-[2px] bg-ink transition-transform duration-[250ms]" />
            <span
              className={`block h-[1.5px] w-[15px] rounded-[2px] bg-ink transition-transform duration-[250ms] ${
                open ? "mt-0 translate-y-[-1.25px] rotate-[-45deg]" : "mt-1"
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="nav-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 overflow-hidden rounded-[20px] border border-line bg-white/95 px-[18px] pt-3.5 pb-4 shadow-[0_18px_40px_-28px_rgba(23,21,18,0.5)]"
          >
            <nav className="grid">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line px-0.5 py-[11px] text-lg font-medium tracking-[-0.03em] last:border-b-0"
                >
                  {link.label}
                </Link>
              ))}
              {session ? (
                <Link
                  href="/repos"
                  onClick={() => setOpen(false)}
                  className="px-0.5 py-[11px] text-lg font-medium tracking-[-0.03em]"
                >
                  Open Repos
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="px-0.5 py-[11px] text-lg font-medium tracking-[-0.03em]"
                >
                  Sign in
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
