import Link from "next/link";
import AuthFlip from "../_components/AuthFlip";

export default function SignupPage() {
  return (
    <div className="flex flex-1 flex-col px-[26px] pt-[22px] pb-10 max-[1024px]:px-5 max-[1024px]:pt-4 max-[1024px]:pb-8 max-[480px]:px-[15px] max-[480px]:pt-3">
      <div className="flex flex-none items-center justify-between gap-4">
        <Link
          className="inline-flex items-center gap-[7px] rounded-[10px] px-1.5 py-1 text-[1.0625rem] font-medium tracking-[-0.03em]"
          href="/"
          aria-label="Lantern, home"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[22px] w-[22px]">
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
              className="text-amber"
              d="M10.1 9.3 12 11.7l1.9-2.4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>lantern</span>
        </Link>

        <Link
          className="inline-flex h-9 items-center gap-[7px] rounded-full border border-line bg-white pr-[13px] pl-2.5 text-[0.8125rem] font-medium text-ink-2 transition-colors hover:border-line-2 hover:text-ink max-[480px]:px-2.5"
          href="/"
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[13px] w-[13px]">
            <path
              d="M13.5 8h-11M6 3.5 1.5 8 6 12.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="max-[480px]:hidden">Back</span>
        </Link>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center pt-[34px] pb-2 max-[1024px]:pt-[26px]">
        <AuthFlip initial="signup" />
      </div>

      <p className="mt-[26px] flex flex-wrap justify-center gap-x-3.5 gap-y-1 font-auth-mono text-[0.625rem] tracking-[0.04em] text-ink-3">
        <Link href="/" className="transition-colors hover:text-ink">
          Privacy
        </Link>
        <Link href="/" className="transition-colors hover:text-ink">
          Terms
        </Link>
        <span>lantern · 2026</span>
      </p>
    </div>
  );
}
