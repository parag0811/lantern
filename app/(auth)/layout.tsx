import { Inter_Tight, JetBrains_Mono } from "next/font/google";

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--ff-auth-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--ff-auth-mono",
});

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${sans.variable} ${mono.variable} flex min-h-svh flex-col bg-white font-auth-sans text-[1.0625rem] leading-[1.55] tracking-[-0.006em] text-ink antialiased [color-scheme:light]`}
    >
      {children}
    </div>
  );
}
