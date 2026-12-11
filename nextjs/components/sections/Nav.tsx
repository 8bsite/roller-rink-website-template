'use client';

import { useEffect, useRef, useState } from 'react';

const MENU_LINKS = [
  { href: '#parties', label: 'Book a party' },
  { href: '#sessions', label: 'Sessions' },
  { href: '#lessons', label: 'Lessons' },
  { href: '#seasons', label: 'Fifty seasons' },
  { href: '#booth', label: 'The booth' },
  { href: '#contact', label: 'Visit' }
];

/** navigation: top bar: stripe mark and wordmark, five section links, Book a party button; hides on scroll down; full-screen phone menu */
export default function Nav() {
  const [open, setOpen] = useState(false);
  // null until the first class change, so the header has no class attribute before that (as in the original)
  const [cls, setCls] = useState<{ solid: boolean; hidden: boolean } | null>(null);
  const openRef = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const after = useRef<'in' | 'out' | null>(null);

  useEffect(() => {
    openRef.current = open;
    if (after.current === 'in') closeBtn.current?.focus();
    else if (after.current === 'out') toggle.current?.focus({ preventScroll: true });
    after.current = null;
  }, [open]);

  useEffect(() => {
    let lastY = window.scrollY, run = 0;
    const set = (solid?: boolean, hidden?: boolean) =>
      setCls(c => {
        const prev = c ?? { solid: false, hidden: false };
        const next = { solid: solid ?? prev.solid, hidden: hidden ?? prev.hidden };
        if (c && c.solid === next.solid && c.hidden === next.hidden) return c;
        if (!c && !next.solid && !next.hidden) return c;
        return next;
      });
    const onScroll = () => {
      const y = window.scrollY, dy = y - lastY;
      lastY = y;
      set(y > 40, undefined);
      if (openRef.current) return;
      if (y < 80) { set(undefined, false); run = 0; return; }
      if (dy === 0) return;
      if (Math.sign(dy) !== Math.sign(run)) run = 0;
      run += dy;
      if (run > 30) set(undefined, true);
      else if (run < -30) set(undefined, false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const change = (next: boolean, focus: 'in' | 'out' | null) => {
    openRef.current = next;
    after.current = focus;
    setOpen(next);
    document.documentElement.style.overflow = next ? 'hidden' : '';
    if (next) {
      setCls(c => (c && c.hidden ? { ...c, hidden: false } : c));
      window.motionKit?.wheel?.stop();
    } else window.motionKit?.wheel?.start();
  };
  const onLink = () => change(false, null);
  const classes = cls ? [cls.solid && 'is-solid', cls.hidden && 'is-hidden'].filter(Boolean).join(' ') : undefined;

  return (
    <header id="nav" className={classes} data-8b-section="navigation" onFocus={() => setCls(c => (c && c.hidden ? { ...c, hidden: false } : c))}>
      <a className="nav__logo" href="#opening" aria-label="Spinway Roller Rink, back to the top">
        {" "}
        <svg className="nav__mark" viewBox="0 0 34 26" aria-hidden="true" focusable="false">
          <rect width="34" height="6" fill="var(--color-4)" />
          <rect y="10" width="34" height="6" fill="var(--color-5)" />
          <rect y="20" width="34" height="6" fill="var(--color-6)" />
        </svg>
        {" "}
        <span className="nav__name">Spinway</span>
        {" "}
      </a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__links" data-8b-items=":scope > li">
          <li>
            <a className="m-link-2" href="#sessions">Sessions</a>
          </li>
          <li>
            <a className="m-link-2" href="#lessons">Lessons</a>
          </li>
          <li>
            <a className="m-link-2" href="#seasons">Fifty seasons</a>
          </li>
          <li>
            <a className="m-link-2" href="#booth">The booth</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Visit</a>
          </li>
        </ul>
      </nav>
      {" "}
      <a className="m-btn nav__cta" href="#parties">
        <span className="m-btn__label">Book a party</span>
      </a>
      {" "}
      <button className="m-icon-btn nav__toggle" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => (open ? change(false, 'out') : change(true, 'in'))}>
        <span className="m-icon-btn__bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="sr-only">Open the menu</span>
      </button>
      {" "}
      <div id="menu" className="menu" hidden={!open} ref={menu} onKeyDown={event => { if (event.key === 'Escape') change(false, 'out'); }}>
        <div className="menu__top">
          <span className="menu__name">Spinway</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" ref={closeBtn} onClick={() => change(false, 'out')}>
            <span className="m-icon-btn__bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="sr-only">Close the menu</span>
          </button>
        </div>
        <ul className="menu__links" data-8b-items=":scope > li">
          {MENU_LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link-2" href={link.href} onClick={onLink}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
