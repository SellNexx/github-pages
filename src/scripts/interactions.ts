// Site-wide micro-interactions. One small module, no dependencies.
// Everything degrades gracefully: content is fully visible and usable without JS.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------------- Navbar: scroll state + reading progress ---------------- */
const navEl = document.querySelector<HTMLElement>('[data-nav]');
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    navEl?.classList.toggle('is-scrolled', y > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    navEl?.style.setProperty('--progress', max > 0 ? String(Math.min(1, y / max)) : '0');
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------------- Desktop dropdown menus ---------------- */
const menus = Array.from(document.querySelectorAll<HTMLElement>('[data-menu]'));
function closeMenus(except?: HTMLElement) {
  menus.forEach((m) => {
    if (m === except) return;
    m.classList.remove('is-open');
    m.querySelector('button')?.setAttribute('aria-expanded', 'false');
  });
}
menus.forEach((menu) => {
  const btn = menu.querySelector('button')!;
  let timer: number | undefined;
  const open = () => { clearTimeout(timer); closeMenus(menu); menu.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); };
  const close = () => { menu.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => (menu.classList.contains('is-open') ? close() : open()));
  if (finePointer) {
    menu.addEventListener('mouseenter', open);
    menu.addEventListener('mouseleave', () => { timer = window.setTimeout(close, 140); });
  }
  menu.addEventListener('focusout', (e) => {
    if (!menu.contains(e.relatedTarget as Node)) close();
  });
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { close(); btn.focus(); }
  });
});
document.addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('[data-menu]')) closeMenus();
});

/* ---------------- Mobile drawer ---------------- */
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
const drawer = document.querySelector<HTMLElement>('[data-mobile]');
function setDrawer(open: boolean) {
  if (!burger || !drawer) return;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.style.overflow = open ? 'hidden' : '';
  // backdrop-filter on the header would make it the containing block of the fixed drawer
  navEl?.classList.toggle('menu-open', open);
  if (open) {
    const bottom = navEl?.getBoundingClientRect().bottom ?? 72;
    drawer.style.top = `${bottom}px`;
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add('is-open'));
  } else {
    drawer.classList.remove('is-open');
    window.setTimeout(() => { if (!drawer.classList.contains('is-open')) drawer.hidden = true; }, reduceMotion ? 0 : 300);
  }
}
burger?.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
drawer?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setDrawer(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && burger?.getAttribute('aria-expanded') === 'true') { setDrawer(false); burger.focus(); }
});
window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) setDrawer(false); });

/* ---------------- Scroll reveal (+ starts in-view animations) ---------------- */
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
  Array.from(group.children).forEach((child, i) => {
    const el = child as HTMLElement;
    if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', group.dataset.stagger || '');
    el.style.setProperty('--i', String(i));
  });
});
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal], [data-inview]');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-in'));
}

// Pause looping decorative animations while off-screen (saves CPU / battery).
if ('IntersectionObserver' in window) {
  const loopIO = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('is-paused', !e.isIntersecting)));
  document.querySelectorAll('[data-loop]').forEach((el) => loopIO.observe(el));
}

/* ---------------- Pointer effects (fine pointers only) ---------------- */
if (finePointer && !reduceMotion) {
  // Cursor spotlight on cards
  document.addEventListener('pointermove', (e) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>('.spotlight');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  // Magnetic buttons
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  // Subtle 3D tilt
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 4;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1200px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  // Parallax layers within a hero: children use var(--px)/var(--py)
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((root) => {
    let raf = 0;
    root.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = root.getBoundingClientRect();
        root.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        root.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    });
    root.addEventListener('pointerleave', () => { root.style.setProperty('--px', '0'); root.style.setProperty('--py', '0'); });
  });
}

/* ---------------- Typewriter (AI assistant demo) ---------------- */
document.querySelectorAll<HTMLElement>('[data-typer]').forEach((el) => {
  const lines: string[] = JSON.parse(el.dataset.typer || '[]');
  const out = el.querySelector<HTMLElement>('[data-typer-out]');
  const stage = el.closest<HTMLElement>('[data-typer-stage]');
  if (!out || !lines.length) return;
  if (reduceMotion) { out.textContent = lines[0]; stage?.classList.add('is-proposed'); return; }
  let li = 0;
  const run = async () => {
    const text = lines[li % lines.length];
    stage?.classList.remove('is-proposed', 'is-approved');
    for (let i = 0; i <= text.length; i++) { out.textContent = text.slice(0, i); await wait(28 + Math.random() * 30); }
    await wait(500); stage?.classList.add('is-proposed');
    await wait(1900); stage?.classList.add('is-approved');
    await wait(2200);
    li++; run();
  };
  const io = new IntersectionObserver((entries) => { if (entries[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.4 });
  io.observe(el);
});
function wait(ms: number) { return new Promise((r) => setTimeout(r, ms)); }

/* ---------------- Tabs ---------------- */
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls')!);
      if (panel) panel.hidden = !on;
    });
    root.style.setProperty('--tab-index', String(tabs.indexOf(tab)));
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        select(tabs[n], true);
      }
    });
  });
});

/* ---------------- Back to top ---------------- */
document.querySelector('[data-back-to-top]')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  document.querySelector<HTMLElement>('.nav__logo')?.focus({ preventScroll: true });
});

/* ---------- Fit section headings on one line (desktop) ---------- */
const fitHeadings = () => {
  const desktop = window.innerWidth >= 1024;
  document.querySelectorAll<HTMLElement>('.fit-line').forEach((h) => {
    h.style.fontSize = '';
    if (!desktop || !h.offsetParent) return;
    const avail = h.clientWidth, need = h.scrollWidth;
    if (need > avail + 1) {
      const fs = parseFloat(getComputedStyle(h).fontSize);
      h.style.fontSize = `${Math.floor(((fs * avail) / need) * 10) / 10 - 0.2}px`;
    }
  });
};
fitHeadings();
document.fonts?.ready.then(fitHeadings);
let fitT = 0;
window.addEventListener('resize', () => { clearTimeout(fitT); fitT = window.setTimeout(fitHeadings, 120); });
document.addEventListener('snx:layout', fitHeadings);

/* ---------- Mega menu: caret position, sliding highlight, product preview ---------- */
menus.forEach((menu) => {
  const btn = menu.querySelector<HTMLElement>('button');
  const panel = menu.querySelector<HTMLElement>('.menu');
  if (!btn || !panel) return;
  const placeCaret = () => {
    const b = btn.getBoundingClientRect(), p = panel.getBoundingClientRect();
    panel.style.setProperty('--caret-x', `${Math.max(24, Math.min(p.width - 24, b.left + b.width / 2 - p.left))}px`);
  };
  btn.addEventListener('pointerenter', placeCaret);
  btn.addEventListener('focus', placeCaret);
  btn.addEventListener('click', placeCaret);
});
document.querySelectorAll<HTMLElement>('[data-hl]').forEach((list) => {
  const hl = list.querySelector<HTMLElement>('.mm__hl');
  if (!hl) return;
  const move = (el: HTMLElement) => {
    hl.style.setProperty('--hl-x', `${el.offsetLeft + (el.parentElement as HTMLElement).offsetLeft}px`);
    hl.style.setProperty('--hl-y', `${el.offsetTop + (el.parentElement as HTMLElement).offsetTop}px`);
    hl.style.setProperty('--hl-w', `${el.offsetWidth}px`);
    hl.style.setProperty('--hl-h', `${el.offsetHeight}px`);
    list.classList.add('has-hl');
  };
  list.querySelectorAll<HTMLElement>('.mm__item').forEach((item) => {
    item.addEventListener('pointerenter', () => move(item));
    item.addEventListener('focus', () => move(item));
  });
  list.addEventListener('pointerleave', () => list.classList.remove('has-hl'));
});
document.querySelectorAll<HTMLElement>('[data-pv-root]').forEach((root) => {
  const items = root.querySelectorAll<HTMLElement>('[data-pv]');
  const panels = root.querySelectorAll<HTMLElement>('[data-pv-panel]');
  const show = (k: string) => {
    panels.forEach((p) => p.classList.toggle('is-on', p.dataset.pvPanel === k));
    items.forEach((i) => i.classList.toggle('is-preview', i.dataset.pv === k));
  };
  items.forEach((i) => { i.addEventListener('pointerenter', () => show(i.dataset.pv!)); i.addEventListener('focus', () => show(i.dataset.pv!)); });
});
