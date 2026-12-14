"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame } from "framer-motion";

type Item = {
  id: string;
  file: string;
  meta: string;
  path: string;
  lines: string;
  note: string;
  lit?: boolean;
};

const ITEMS: Item[] = [
  {
    id: "answer",
    file: "answer.ts",
    meta: "services · 214 lines",
    path: "server/services/answer.ts",
    lines: "L42–L58",
    note: "assembles the answer, drops uncited claims",
    lit: true,
  },
  {
    id: "retrieval",
    file: "retrieval.ts",
    meta: "services · 188 lines",
    path: "server/services/retrieval.ts",
    lines: "L64–L101",
    note: "picks the seed files, follows imports two hops",
    lit: true,
  },
  {
    id: "walk",
    file: "importWalk.ts",
    meta: "tools · 96 lines",
    path: "server/tools/importWalk.ts",
    lines: "L18–L63",
    note: "walks the import graph, stops at depth two",
  },
  {
    id: "deepseek",
    file: "deepseek.ts",
    meta: "lib/ai · 71 lines",
    path: "lib/ai/deepseek.ts",
    lines: "L12–L44",
    note: "the model call, provider and model from env",
  },
  {
    id: "mcp",
    file: "search_code.ts",
    meta: "mcp · 104 lines",
    path: "server/mcp/search_code.ts",
    lines: "L26–L88",
    note: "exposes search_code as an MCP tool",
  },
  {
    id: "route",
    file: "route.ts",
    meta: "api/ask · 38 lines",
    path: "app/api/ask/route.ts",
    lines: "L9–L24",
    note: "thin handler: auth, validate, call the service",
  },
  {
    id: "auth",
    file: "requireAuth.ts",
    meta: "lib/auth · 64 lines",
    path: "lib/auth/requireAuth.ts",
    lines: "L31–L52",
    note: "session lookup, 401 when missing",
  },
  {
    id: "schema",
    file: "schema.prisma",
    meta: "prisma · 132 lines",
    path: "prisma/schema.prisma",
    lines: "L12–L48",
    note: "every user query is scoped by userId",
  },
];

const NODES = [
  { id: "answer", cx: 212, cy: 58 },
  { id: "retrieval", cx: 332, cy: 104 },
  { id: "walk", cx: 452, cy: 46 },
  { id: "deepseek", cx: 580, cy: 88 },
  { id: "mcp", cx: 704, cy: 52 },
  { id: "route", cx: 826, cy: 96 },
  { id: "auth", cx: 928, cy: 168 },
  { id: "schema", cx: 150, cy: 404 },
];

export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angle = useRef(-18);
  const target = useRef<number | null>(null);
  const pinned = useRef<number | null>(null);
  const hovered = useRef(false);
  const dragging = useRef(false);
  const dragMoved = useRef(false);
  const dragStartX = useRef(0);
  const dragBase = useRef(0);
  const inView = useRef(true);
  const rx = useRef(340);
  const ry = useRef(150);
  const [selected, setSelected] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useEffect(() => {
    function measure() {
      const stage = stageRef.current;
      if (!stage) return;
      rx.current = Math.min(stage.clientWidth * 0.355, 372);
      ry.current = Math.min(stage.clientHeight * 0.285, 152);
    }

    function place() {
      const total = ITEMS.length;
      const step = 360 / total;
      for (let i = 0; i < total; i++) {
        const element = itemRefs.current[i];
        if (!element) continue;
        const a = ((angle.current + i * step) * Math.PI) / 180;
        const x = Math.cos(a) * rx.current;
        const y = Math.sin(a) * ry.current;
        const depth = (Math.sin(a) + 1) / 2;
        const isPinned = pinned.current === i;
        const scale = isPinned ? 1.09 : 0.8 + depth * 0.26;
        const lift = isPinned ? -8 : 0;
        element.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${(y + lift).toFixed(1)}px) scale(${scale.toFixed(3)})`;
        element.style.zIndex = String(isPinned ? 200 : 10 + Math.round(depth * 80));
        element.style.opacity = String(isPinned ? 1 : 0.42 + depth * 0.58);
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      measure();
      place();
    });

    measure();
    place();

    if (stageRef.current) resizeObserver.observe(stageRef.current);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", place, { passive: true });

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              inView.current = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0 },
          )
        : null;
    if (observer && stageRef.current) observer.observe(stageRef.current);

    const interval = window.setInterval(place, 40);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", place);
      observer?.disconnect();
      window.clearInterval(interval);
    };
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !inView.current) return;
    if (target.current !== null) {
      angle.current += (target.current - angle.current) * 0.13;
      if (Math.abs(target.current - angle.current) < 0.12) {
        angle.current = target.current;
        target.current = null;
      }
    } else if (!hovered.current && !dragging.current && pinned.current === null) {
      angle.current += (6.4 * delta) / 1000;
    }
  });

  function pin(index: number) {
    if (pinned.current === index) {
      pinned.current = null;
      target.current = null;
      setSelected(index);
      return;
    }
    pinned.current = index;
    const step = 360 / ITEMS.length;
    const desired = 90 - index * step;
    const delta = (((desired - angle.current) % 360) + 540) % 360 - 180;
    target.current = angle.current + delta;
    setSelected(index);
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragging.current = true;
    dragMoved.current = false;
    dragStartX.current = event.clientX;
    dragBase.current = angle.current;
    target.current = null;
    ringRef.current?.classList.add("cursor-grabbing");
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    const dx = event.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) dragMoved.current = true;
    angle.current = dragBase.current + dx * 0.32;
  }

  function onPointerUp() {
    dragging.current = false;
    ringRef.current?.classList.remove("cursor-grabbing");
  }

  const current = ITEMS[selected];

  return (
    <div
      ref={stageRef}
      className="relative mt-1.5 h-[clamp(390px,53vh,570px)] w-full flex-none max-[760px]:h-[clamp(340px,46vh,400px)]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.svg
          viewBox="0 0 1000 520"
          fill="none"
          className="absolute inset-[-6%_-2%] h-[112%] w-[104%]"
          animate={reduceMotion ? undefined : { rotate: [-1, 1], scale: [1, 1.02] }}
          transition={{ duration: 40, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        >
          <g stroke="#0c6b5d" strokeOpacity="0.16" strokeWidth="1">
            <line x1="92" y1="92" x2="212" y2="58" />
            <line x1="212" y1="58" x2="332" y2="104" />
            <line x1="332" y1="104" x2="452" y2="46" />
            <line x1="452" y1="46" x2="580" y2="88" />
            <line x1="580" y1="88" x2="704" y2="52" />
            <line x1="704" y1="52" x2="826" y2="96" />
            <line x1="826" y1="96" x2="928" y2="168" />
            <line x1="928" y1="168" x2="946" y2="288" />
            <line x1="946" y1="288" x2="888" y2="396" />
            <line x1="888" y1="396" x2="776" y2="456" />
            <line x1="776" y1="456" x2="650" y2="492" />
            <line x1="650" y1="492" x2="520" y2="470" />
            <line x1="520" y1="470" x2="392" y2="500" />
            <line x1="392" y1="500" x2="270" y2="458" />
            <line x1="270" y1="458" x2="150" y2="404" />
            <line x1="150" y1="404" x2="78" y2="298" />
            <line x1="78" y1="298" x2="92" y2="92" />
            <line x1="150" y1="404" x2="92" y2="92" />
            <line x1="332" y1="104" x2="452" y2="46" />
            <line x1="704" y1="52" x2="826" y2="96" />
            <line x1="520" y1="470" x2="650" y2="492" />
            <line x1="270" y1="458" x2="392" y2="500" />
            <line x1="928" y1="168" x2="826" y2="96" />
            <line x1="78" y1="298" x2="270" y2="458" />
            <line x1="150" y1="404" x2="270" y2="458" />
            <line x1="392" y1="500" x2="270" y2="458" />
          </g>

          <g stroke="#d98b2b" strokeOpacity="0.42" strokeWidth="1.3">
            <line x1="212" y1="58" x2="332" y2="104" />
            <line x1="332" y1="104" x2="452" y2="46" />
            <line x1="452" y1="46" x2="580" y2="88" />
            <line x1="580" y1="88" x2="704" y2="52" />
          </g>

          {NODES.map((node) => {
            const on = current.id === node.id;
            return (
              <g key={node.id}>
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="22"
                  fill="#ffb43e"
                  opacity={on ? 0.16 : 0}
                  style={{ transition: "opacity .45s cubic-bezier(.16,1,.3,1)" }}
                />
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="3.4"
                  fill={on ? "#e0902a" : "#0c6b5d"}
                  fillOpacity={on ? 1 : 0.45}
                  style={{ transition: "fill .35s cubic-bezier(.16,1,.3,1)" }}
                />
              </g>
            );
          })}

          <g fill="#0c6b5d" fillOpacity="0.3">
            <circle cx="92" cy="92" r="2.4" />
            <circle cx="946" cy="288" r="2.4" />
            <circle cx="888" cy="396" r="2.4" />
            <circle cx="776" cy="456" r="2.4" />
            <circle cx="650" cy="492" r="2.4" />
            <circle cx="520" cy="470" r="2.4" />
            <circle cx="392" cy="500" r="2.4" />
            <circle cx="270" cy="458" r="2.4" />
            <circle cx="78" cy="298" r="2.4" />
          </g>

          <ellipse cx="500" cy="452" rx="86" ry="12" fill="#e0902a" fillOpacity="0.1" />
        </motion.svg>

        <motion.div
          className="absolute top-1/2 left-1/2 h-[min(620px,82vw)] w-[min(620px,82vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,180,62,0.26)_0%,rgba(255,180,62,0.09)_38%,rgba(255,180,62,0)_68%)]"
          animate={reduceMotion ? undefined : { opacity: [0.8, 1], scale: [0.96, 1.05] }}
          transition={{ duration: 9, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 h-[min(250px,36vw)] w-[min(250px,36vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,205,128,0.6)_0%,rgba(255,186,78,0.16)_48%,rgba(255,186,78,0)_70%)]"
          animate={reduceMotion ? undefined : { opacity: [0.8, 1], scale: [0.96, 1.05] }}
          transition={{ duration: 5.5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        />

        <motion.svg
          viewBox="0 0 96 120"
          fill="none"
          className="absolute top-1/2 left-1/2 w-[104px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_18px_30px_rgba(224,144,42,0.18)] max-[760px]:w-[84px]"
          animate={reduceMotion ? undefined : { y: [0, -6, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "50% 60%" }}
        >
          <motion.circle
            cx="48"
            cy="46"
            r="33"
            fill="#ffb43e"
            style={{ transformOrigin: "48px 46px" }}
            animate={reduceMotion ? undefined : { opacity: [0.1, 0.2, 0.1], scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <path
            d="M48 14c-15.5 0-28 12.5-28 28 0 10.8 6.1 20.2 15.1 25v6.4h25.8V67c9-4.8 15.1-14.2 15.1-25 0-15.5-12.5-28-28-28Z"
            fill="#fffdf8"
            stroke="#e2dacb"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          <circle cx="39.5" cy="42" r="2.8" fill="#171512" />
          <circle cx="56.5" cy="42" r="2.8" fill="#171512" />
          <path
            d="M42 50.5c1.8 2.3 3.8 3.4 6 3.4s4.2-1.1 6-3.4"
            stroke="#171512"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="33.5" cy="49" r="3.2" fill="#e0902a" fillOpacity="0.16" />
          <circle cx="62.5" cy="49" r="3.2" fill="#e0902a" fillOpacity="0.16" />

          <rect x="36" y="75" width="24" height="6" rx="3" fill="#e6dfd1" stroke="#d9d1c0" strokeWidth="1.2" />
          <rect x="38.5" y="84" width="19" height="5" rx="2.5" fill="#d6cdba" />
          <rect x="42" y="92" width="12" height="4" rx="2" fill="#c6bca8" />

          <motion.path
            d="M48 64v-8"
            stroke="#e0902a"
            strokeWidth="2.4"
            strokeLinecap="round"
            animate={reduceMotion ? undefined : { opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.svg>

        <div className="absolute top-1/2 left-1/2 h-[min(300px,57vh)] w-[min(680px,71vw)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line-2">
          <motion.div
            className="absolute inset-0 rounded-full border border-transparent border-t-[rgba(224,144,42,0.55)] border-r-[rgba(224,144,42,0.2)]"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <div className="absolute top-1/2 left-1/2 h-[min(312px,59vh)] w-[min(694px,72vw)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line opacity-70" />
      </div>

      <div
        ref={ringRef}
        role="group"
        aria-label="Files Lantern read to answer this question. Drag to spin, select to pin."
        className="absolute inset-0 cursor-grab touch-pan-y"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {ITEMS.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            type="button"
            aria-pressed={pinned.current === index}
            className={`absolute top-1/2 left-1/2 flex w-[152px] cursor-pointer flex-col gap-[2px] rounded-[12px] border bg-white px-[11px] pt-[9px] pb-[10px] text-left shadow-[0_10px_24px_-22px_rgba(23,21,18,0.8)] transition-[border-color,box-shadow,background-color] duration-[250ms] hover:border-line-2 hover:bg-paper max-[760px]:w-[118px] max-[760px]:px-[9px] max-[760px]:py-2 max-[520px]:w-[104px] ${
              pinned.current === index ? "border-ink" : "border-line"
            } ${index >= 4 ? "max-[760px]:hidden" : ""}`}
            onMouseEnter={() => {
              if (dragging.current) return;
              hovered.current = true;
              setSelected(index);
            }}
            onMouseLeave={() => {
              hovered.current = false;
              if (pinned.current === null) setSelected(0);
            }}
            onClick={() => {
              if (dragMoved.current) return;
              pin(index);
            }}
          >
            <span className="flex items-center gap-1.5 font-[family-name:var(--ff-landing-mono)] text-[0.6875rem] tracking-[-0.01em] whitespace-nowrap text-ink max-[760px]:text-[0.625rem]">
              <i
                className={`h-[5px] w-[5px] flex-none rounded-full ${
                  item.lit ? "bg-amber" : "bg-[#9cc4b9]"
                }`}
              />
              {item.file}
            </span>
            <span className="truncate font-[family-name:var(--ff-landing-mono)] text-[0.5625rem] tracking-[0.02em] whitespace-nowrap text-faint max-[760px]:text-[0.5rem]">
              {item.meta}
            </span>
          </button>
        ))}
      </div>

      <div
        className="absolute bottom-0.5 left-1/2 flex w-[min(480px,100%)] -translate-x-1/2 items-center gap-2.5 rounded-full border border-line bg-white/80 py-[9px] pr-3.5 pl-3 font-[family-name:var(--ff-landing-mono)] text-[0.6875rem] text-ink-2 backdrop-blur-[12px] max-[760px]:gap-2 max-[760px]:px-3 max-[760px]:py-2 max-[760px]:text-[0.625rem]"
        aria-live="polite"
      >
        <span className="h-full w-[3px] self-stretch rounded-[2px] bg-amber" />
        <span className="truncate text-ink">{current.path}</span>
        <span className="whitespace-nowrap text-amber-ink">{current.lines}</span>
        <span className="text-line-2 max-[760px]:hidden">—</span>
        <span className="min-w-0 truncate text-ink-3 max-[760px]:hidden">
          {current.note}
        </span>
      </div>
    </div>
  );
}
