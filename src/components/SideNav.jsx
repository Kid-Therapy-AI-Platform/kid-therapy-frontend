import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  LineChart,
  User,
  ListChecks,
  Star,
  ClipboardList,
  LogOut,
} from "lucide-react";
import logout from "@/services/logout";

const ITEMS = [
  { id: "overview", label: "نظرة عامة", icon: LayoutGrid },
  { id: "chart", label: "درجة الخوف", icon: LineChart },
  { id: "child", label: "الطفل", icon: User },
  { id: "steps", label: "الخطوات", icon: ListChecks },
  { id: "stars", label: "النجوم", icon: Star },
  { id: "assessment", label: "التقييم", icon: ClipboardList },
];

export default function SideNav() {
  const [active, setActive] = useState("overview");
  const locked = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    const els = ITEMS.slice(1)
      .map((i) => document.getElementById(i.id))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (es) => {
        if (!locked.current)
          es.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    const onScroll = () => {
      if (!locked.current && window.scrollY < 80) setActive("overview");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (id) => {
    setActive(id);
    locked.current = true;
    setTimeout(() => (locked.current = false), 900);
    if (id === "overview") window.scrollTo({ top: 0, behavior: "smooth" });
    else
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const btn = (on) =>
    `group relative size-11 rounded-full grid place-items-center transition-all duration-300 ${
      on
        ? "bg-ink text-white scale-105 shadow-md"
        : "text-muted hover:bg-white/70 hover:text-ink"
    }`;

  return (
    <nav
      aria-label="التنقل"
      className="fixed z-30 inset-x-3 bottom-3 lg:inset-x-auto lg:bottom-auto lg:right-4 lg:top-1/2 lg:-translate-y-1/2
                 flex lg:flex-col items-center justify-around lg:justify-center gap-1 lg:gap-2
                 bg-white/85 lg:bg-transparent backdrop-blur lg:backdrop-blur-none rounded-full lg:rounded-none p-2 lg:p-0 shadow-lg lg:shadow-none border border-line/60 lg:border-0"
    >
      {ITEMS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => go(id)}
          className={btn(active === id)}
          aria-label={label}
          aria-current={active === id ? "true" : undefined}
        >
          <Icon size={19} aria-hidden="true" />
          <span className="pointer-events-none absolute end-full me-3 hidden lg:block whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-xs text-white opacity-0 translate-x-1 transition group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100">
            {label}
          </span>
        </button>
      ))}
      <button
        onClick={() => {
          logout();
          navigate("/login", { replace: true });
        }}
        className={`${btn(false)} lg:mt-3`}
        aria-label="تسجيل الخروج"
      >
        <LogOut size={19} aria-hidden="true" />
      </button>
    </nav>
  );
}
