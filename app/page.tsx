"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import LandingNav from "./_components/LandingNav";
import HeroStage from "./_components/HeroStage";
import Reveal from "./_components/Reveal";

const CHIPS = [
  { label: "How does auth work?", icon: "M8 2v12M4 2v12M12 2v12" },
  {
    label: "Where is retrieval?",
    icon: "M2.5 4.5h4.2l1.6 1.8h5.2v5.4c0 .6-.5 1.1-1.1 1.1H3.6c-.6 0-1.1-.5-1.1-1.1V4.5Z",
  },
  {
    label: "What calls the LLM?",
    icon: "M6.6 6.3c0-.9.7-1.5 1.5-1.5s1.5.6 1.5 1.4c0 1.4-1.5 1.2-1.5 2.6",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Find the seed files",
    sub: "question embedded against file summaries",
    ref: "retrieval.ts:64",
  },
  {
    n: "02",
    title: "Read only those",
    sub: "3–5 seeds, capped at 25 files",
    ref: "answer.ts:32",
  },
  {
    n: "03",
    title: "Cite or drop it",
    sub: "no file and line, no claim",
    ref: "answer.ts:95",
  },
];

const LIT = [
  ["lib/auth/", "requireRole.ts", "3 cited"],
  ["server/auth/", "session.ts", "6 cited"],
  ["app/api/ask/", "route.ts", "3 cited"],
];

export default function Home() {
  return (
    <div className="min-h-svh bg-white font-[family-name:var(--ff-landing-sans)] text-[1.0625rem] leading-[1.55] tracking-[-0.006em] text-ink antialiased">
      <a
        href="#main"
        className="fixed top-3 left-3 z-[200] -translate-y-[160%] rounded-full bg-ink px-4 py-2.5 text-[0.9rem] font-medium text-white transition-transform duration-[250ms] focus-visible:translate-y-0"
      >
        Skip to content
      </a>

      <LandingNav />

      <main id="main">
        <section className="relative isolate flex min-h-svh flex-col pt-[108px] pb-[34px] max-[760px]:pt-24 max-[760px]:pb-[26px] [@media(max-height:780px)]:pt-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[52%] left-1/2 -z-10 h-[min(620px,74vh)] w-[min(1000px,120vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,184,78,0.13),rgba(255,184,78,0)_66%)]"
          />

          <div className="mx-auto flex w-[min(1200px,calc(100%-40px))] flex-1 flex-col items-center">
            <h1 className="m-0 text-center font-medium text-[clamp(2.7rem,6.2vw,5.2rem)] leading-[0.9] tracking-[-0.045em] text-balance max-[760px]:text-[clamp(2.4rem,9.2vw,3.3rem)]">
              <span className="block">
                <motion.span
                  className="block"
                  initial={{ clipPath: "inset(-14% 0 108% 0)" }}
                  animate={{ clipPath: "inset(-14% -2% -14% -2%)" }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
                >
                  Your codebase,
                </motion.span>
              </span>
              <span className="block">
                <motion.span
                  className="block"
                  initial={{ clipPath: "inset(-14% 0 108% 0)" }}
                  animate={{ clipPath: "inset(-14% -2% -14% -2%)" }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
                >
                  with the lights <em className="not-italic text-amber-ink">on</em>.
                </motion.span>
              </span>
            </h1>

            <HeroStage />

            <div className="flex w-full flex-col items-center gap-4 pt-2 text-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="flex flex-wrap justify-center gap-2"
              >
                {CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-[7px] rounded-full border border-line bg-white px-[13px] text-[0.8438rem] text-ink-2 transition-colors duration-200 hover:border-line-2 hover:bg-paper hover:text-ink max-[760px]:min-h-[42px] max-[760px]:text-[0.8125rem]"
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="flex-none text-[#9cc4b9]"
                    >
                      <path
                        d={chip.icon}
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    {chip.label}
                  </button>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section id="how" className="border-t border-line py-[clamp(56px,8vw,104px)]">
          <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] items-start gap-[clamp(36px,6vw,80px)] max-[940px]:grid-cols-1">
            <Reveal>
              <p className="mb-5 flex items-center gap-2.5 font-[family-name:var(--ff-landing-mono)] text-[0.625rem] tracking-[0.14em] text-ink-3 uppercase after:h-px after:flex-1 after:bg-line">
                <span className="whitespace-nowrap">How an answer is built</span>
              </p>
              <h2 className="m-0 font-medium text-[clamp(1.9rem,3.5vw,2.8rem)] leading-[1.02] tracking-[-0.038em] text-balance">
                Ask once.
                <br />
                Get the walkthrough.
              </h2>

              <ol className="mt-[30px] list-none p-0">
                {STEPS.map((step) => (
                  <li
                    key={step.n}
                    className="grid grid-cols-[30px_minmax(0,1fr)_auto] items-baseline gap-3.5 border-t border-line py-[18px] last:border-b max-[520px]:grid-cols-[26px_minmax(0,1fr)]"
                  >
                    <span className="grid h-[26px] w-[26px] place-items-center rounded-full border border-line font-[family-name:var(--ff-landing-mono)] text-[0.625rem] text-ink-3">
                      {step.n}
                    </span>
                    <h3 className="m-0 text-base font-medium tracking-[-0.02em]">
                      {step.title}
                      <span className="mt-[3px] block font-[family-name:var(--ff-landing-mono)] text-[0.6875rem] font-normal tracking-normal text-ink-3">
                        {step.sub}
                      </span>
                    </h3>
                    <span className="font-[family-name:var(--ff-landing-mono)] text-[0.625rem] whitespace-nowrap text-ink-3 max-[520px]:hidden">
                      {step.ref}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.08} className="w-full">
              <div className="overflow-hidden rounded-[20px] border border-line bg-gradient-to-b from-white to-paper">
                <div className="flex items-baseline justify-between gap-3.5 border-b border-line px-[18px] py-[15px] font-[family-name:var(--ff-landing-mono)] text-[0.6875rem] max-[520px]:flex-col max-[520px]:gap-[3px]">
                  <span className="tracking-[-0.01em] text-ink">
                    lit files · “how does auth work?”
                  </span>
                  <span className="whitespace-nowrap text-ink-3">5 of 148</span>
                </div>

                <svg
                  viewBox="0 0 520 300"
                  fill="none"
                  role="img"
                  aria-label="Dependency map with five highlighted files"
                  className="block h-auto w-full"
                >
                  <g stroke="#0c6b5d" strokeOpacity="0.14" strokeWidth="1">
                    <line x1="52" y1="176" x2="86" y2="72" />
                    <line x1="86" y1="72" x2="158" y2="48" />
                    <line x1="158" y1="48" x2="182" y2="140" />
                    <line x1="182" y1="140" x2="112" y2="236" />
                    <line x1="112" y1="236" x2="52" y2="176" />
                    <line x1="182" y1="140" x2="238" y2="244" />
                    <line x1="238" y1="244" x2="322" y2="108" />
                    <line x1="322" y1="108" x2="390" y2="216" />
                    <line x1="390" y1="216" x2="464" y2="272" />
                    <line x1="464" y1="272" x2="438" y2="126" />
                    <line x1="438" y1="126" x2="390" y2="216" />
                    <line x1="438" y1="126" x2="322" y2="108" />
                    <line x1="238" y1="244" x2="300" y2="286" />
                    <line x1="86" y1="72" x2="52" y2="176" />
                  </g>

                  <g stroke="#d98b2b" strokeOpacity="0.55" strokeWidth="1.4">
                    <line x1="86" y1="72" x2="182" y2="140" />
                    <line x1="182" y1="140" x2="112" y2="236" />
                    <line x1="182" y1="140" x2="322" y2="108" />
                    <line x1="322" y1="108" x2="390" y2="216" />
                  </g>

                  <g fill="#0c6b5d" fillOpacity="0.36">
                    <circle cx="52" cy="176" r="2.6" />
                    <circle cx="158" cy="48" r="2.6" />
                    <circle cx="238" cy="244" r="2.6" />
                    <circle cx="300" cy="286" r="2.6" />
                    <circle cx="464" cy="272" r="2.6" />
                    <circle cx="438" cy="126" r="2.6" />
                  </g>

                  <g fill="#e0902a" fillOpacity="0.12">
                    <circle cx="86" cy="72" r="24" />
                    <circle cx="182" cy="140" r="24" />
                    <circle cx="112" cy="236" r="24" />
                    <circle cx="322" cy="108" r="24" />
                    <circle cx="390" cy="216" r="24" />
                  </g>
                  <g fill="#e0902a">
                    <circle cx="86" cy="72" r="4.4" />
                    <circle cx="182" cy="140" r="4.4" />
                    <circle cx="112" cy="236" r="4.4" />
                    <circle cx="322" cy="108" r="4.4" />
                    <circle cx="390" cy="216" r="4.4" />
                  </g>

                  <g fontFamily="var(--ff-landing-mono)" fontSize="9" fill="#57534a">
                    <text x="96" y="68">requireRole.ts:18</text>
                    <text x="192" y="136">session.ts:44</text>
                    <text x="122" y="232">auth.ts:96</text>
                    <text x="332" y="104">ask/route.ts:12</text>
                    <text x="352" y="244">requireAuth.ts:31</text>
                  </g>
                </svg>

                <ul className="m-0 list-none px-[18px] pt-0 pb-1.5">
                  {LIT.map(([dir, file, count]) => (
                    <li
                      key={file}
                      className="flex items-center gap-[9px] border-t border-line py-[11px] font-[family-name:var(--ff-landing-mono)] text-[0.6875rem] text-ink-2 before:h-[5px] before:w-[5px] before:flex-none before:rounded-full before:bg-amber"
                    >
                      <span className="text-ink">
                        {dir}
                        <b className="font-medium">{file}</b>
                      </span>
                      <span className="ml-auto whitespace-nowrap text-faint">
                        {count}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-4 border-t border-line px-[18px] py-3 font-[family-name:var(--ff-landing-mono)] text-[0.5625rem] tracking-[0.04em] text-ink-3 max-[520px]:flex-wrap max-[520px]:gap-x-3.5 max-[520px]:gap-y-2">
                  <span className="inline-flex items-center gap-1.5">
                    <i className="inline-block h-1.5 w-1.5 rounded-full bg-amber" />
                    used in the answer
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="inline-block h-1.5 w-1.5 rounded-full bg-[#9cc4b9]" />
                    skipped
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-clip border-t border-line py-[clamp(64px,10vw,120px)]">
          <div
            aria-hidden="true"
            className="absolute top-[-160px] left-1/2 h-[420px] w-[680px] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(255,180,62,0.15),rgba(255,180,62,0)_68%)]"
          />
          <Reveal className="relative mx-auto flex w-[min(1200px,calc(100%-40px))] flex-col items-center gap-[18px] text-center">
            <h2 className="m-0 max-w-[18ch] font-medium text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] tracking-[-0.038em] text-balance">
              Put your repo under the light.
            </h2>
            <p className="m-0 max-w-[44ch] text-ink-2">
              One real question. You get the answer, the files, and the lines
              behind both.
            </p>
            <Link
              href="/signup"
              className="group mt-1 inline-flex min-h-[50px] items-center justify-center gap-[7px] rounded-full bg-ink px-6 text-[0.9375rem] font-medium tracking-[-0.01em] text-white transition-colors duration-200 hover:bg-[#2b2721]"
            >
              Create an account
              <svg
                className="transition-transform duration-300 group-hover:translate-x-[3px]"
                width="13"
                height="13"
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
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line px-0 pt-6 pb-[30px]">
        <div className="mx-auto flex w-[min(1200px,calc(100%-40px))] flex-wrap items-center justify-between gap-3 text-[0.8125rem] text-ink-3">
          <Link
            href="/"
            className="inline-flex items-center gap-[7px] text-[0.9375rem] font-medium tracking-[-0.03em] text-ink"
            aria-label="Lantern, home"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
            </svg>
            <span>lantern</span>
          </Link>
          <span>Ask a codebase, see the path.</span>
          <div className="flex gap-[18px]">
            <Link href="#how" className="transition-colors hover:text-ink">
              MCP
            </Link>
            <Link href="#how" className="transition-colors hover:text-ink">
              Docs
            </Link>
            <Link href="#how" className="transition-colors hover:text-ink">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
