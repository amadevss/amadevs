"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import SocialLinks from "./SocialLinks";
import Icon from "./Icon";

export type NavItem = { href: string; label: string };

const NAV: NavItem[] = [
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#roles", label: "Roles" },
  { href: "/#conferencias", label: "Conferencias" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/blog", label: "Blog" },
  { href: "/agenda", label: "Agenda" },
  // En producción el middleware lleva /profe a profe.<dominio>.
  { href: "/profe", label: "Profe" },
];

const SUBDOMAINS = ["cursos.", "profe."];

const DEFAULT_BRAND =
  "bg-gradient-to-r from-violet-400 via-fuchsia-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(168,85,247,0.35)]";

type Props = {
  /** Enlaces del menú; por defecto, los del sitio principal. */
  nav?: NavItem[];
  /** Clases del logo "BOP" (el sitio de profe lo pinta en naranja). */
  brandClassName?: string;
  /** A dónde lleva el logo; por defecto, al inicio del sitio principal. */
  homeHref?: string;
};

export default function HeaderClient({ nav = NAV, brandClassName = DEFAULT_BRAND, homeHref = "/" }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // En cursos.<dominio> y profe.<dominio> las rutas del sitio principal
  // (/blog, /agenda…) apuntan al dominio principal. Los "#ancla" y las URLs
  // absolutas se dejan tal cual.
  const [mainOrigin, setMainOrigin] = useState("");
  const to = (href: string) => (href.startsWith("/") ? `${mainOrigin}${href}` : href);

  // En la barra de escritorio "Agenda" ya está como botón CTA, así que se
  // omite del listado de enlaces para que no quede amontonado.
  const desktopNav = nav.filter((item) => item.href !== "/agenda");

  useEffect(() => {
    const host = window.location.host;
    const sub = SUBDOMAINS.find((s) => host.startsWith(s));
    if (sub) setMainOrigin(`${window.location.protocol}//${host.slice(sub.length)}`);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50" style={{ viewTransitionName: "site-header" }}>
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "mt-3 mb-2 rounded-full border border-border bg-surface py-2 shadow-[var(--shadow-md)]"
            : "mt-3 border border-transparent py-4"
        }`}
      >
        <Link
          href={to(homeHref)}
          className="group flex shrink-0 items-center gap-2.5 font-display text-[22px] font-semibold tracking-tight"
        >
        <span className={brandClassName}>
            BOP
          </span>
        </Link>

        <nav className="hidden items-center gap-0 xl:flex">
          {desktopNav.map((item) => (
            <Link
              key={item.href}
              href={to(item.href)}
              className="rounded-full px-2.5 py-2 whitespace-nowrap text-sm font-medium text-muted transition hover:bg-primary-soft hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <Link
            href={to("/agenda")}
            className=" shrink-0 rounded-full px-2.5 py-1.5 text-xs sm:px-3.5 sm:text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] inline-flex"
            style={{ background: "var(--grad)" }}
          >
            <span className="sm:hidden">Agenda</span><span className="hidden sm:inline">Agenda una sesión</span>
          </Link>
          <ThemeToggle />
          <Link
            href={to("/dashboard")}
            aria-label="Dashboard"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border-strong bg-surface text-fg shadow-[var(--shadow-sm)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
          >
            <Icon name="dashboard" className="h-[18px] w-[18px]" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border-strong bg-surface xl:hidden"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-1 max-w-5xl px-5 xl:hidden">
          <nav className="flex flex-col gap-1 rounded-2xl border border-border bg-surface p-2 shadow-[var(--shadow-lg)]">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={to(item.href)}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition hover:bg-primary-soft hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-1 border-t border-border px-1 pt-2">
              <SocialLinks />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
