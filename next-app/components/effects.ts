// DOM enhancements for the server-rendered page markup. Each init returns a cleanup function.
type Cleanup = () => void;
const noop: Cleanup = () => {};

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initHeroSlider(root: ParentNode): Cleanup {
  const el = root.querySelector<HTMLElement>("[data-hero-slider]");
  if (!el) return noop;
  const slides = Array.from(el.querySelectorAll<HTMLElement>(".hero-slide"));
  const dotsWrap = el.querySelector<HTMLElement>(".hero-slider-dots");
  const indexEl = el.querySelector<HTMLElement>("[data-hero-index]");
  const labelEl = el.querySelector<HTMLElement>("[data-hero-label]");
  if (!slides.length || !dotsWrap) return noop;

  let index = 0;
  let timer: ReturnType<typeof setInterval> | undefined;
  const reduced = reducedMotion();
  dotsWrap.replaceChildren();

  const pad = (n: number) => String(n).padStart(2, "0");

  const show = (n: number) => {
    const next = (n + slides.length) % slides.length;
    if (next === index && slides[index].classList.contains("is-active")) return;
    const prev = slides[index];
    prev.classList.remove("is-active");
    prev.classList.add("is-leaving");
    setTimeout(() => prev.classList.remove("is-leaving"), 400);
    index = next;
    slides[index].classList.remove("is-leaving");
    slides[index].classList.add("is-active");
    if (indexEl) indexEl.textContent = `${pad(index + 1)} / ${pad(slides.length)}`;
    if (labelEl) labelEl.textContent = slides[index].dataset.label ?? "";
    dots.forEach((d, i) => {
      d.classList.toggle("is-active", i === index);
      d.setAttribute("aria-selected", i === index ? "true" : "false");
    });
  };
  const restart = () => {
    clearInterval(timer);
    if (!reduced) timer = setInterval(() => show(index + 1), 5000);
  };
  const dots = slides.map((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", slide.dataset.label ?? `Slide ${i + 1}`);
    dot.addEventListener("click", () => {
      show(i);
      restart();
    });
    dotsWrap.appendChild(dot);
    return dot;
  });
  dots[0].classList.add("is-active");
  dots[0].setAttribute("aria-selected", "true");

  const pause = () => clearInterval(timer);
  if (!reduced) {
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", restart);
    restart();
  }
  return () => {
    clearInterval(timer);
    el.removeEventListener("mouseenter", pause);
    el.removeEventListener("mouseleave", restart);
    dotsWrap.replaceChildren();
  };
}

export function initAppSlider(root: ParentNode): Cleanup {
  const el = root.querySelector<HTMLElement>("[data-app-slider]");
  if (!el) return noop;
  const slides = Array.from(el.querySelectorAll<HTMLElement>(".app-slide"));
  const dots = Array.from(el.querySelectorAll<HTMLButtonElement>(".app-dots button"));
  const title = el.querySelector(".app-caption strong");
  const note = el.querySelector(".app-caption span");
  if (!slides.length) return noop;

  let index = 0;
  const show = (n: number) => {
    index = (n + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle("is-active", i === index);
      s.setAttribute("aria-hidden", i === index ? "false" : "true");
    });
    dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
    if (title) title.textContent = slides[index].dataset.name ?? "";
    if (note) note.textContent = slides[index].dataset.note ?? "";
  };
  show(0);

  const onClick = (e: Event) => {
    const target = e.target as HTMLElement;
    const nav = target.closest<HTMLElement>(".app-nav");
    if (nav) return show(index + Number(nav.dataset.dir));
    const dot = target.closest("button");
    const i = dot ? dots.indexOf(dot as HTMLButtonElement) : -1;
    if (i >= 0) show(i);
  };
  el.addEventListener("click", onClick);
  const timer = reducedMotion() ? undefined : setInterval(() => show(index + 1), 4500);
  return () => {
    clearInterval(timer);
    el.removeEventListener("click", onClick);
  };
}

export function initFaq(root: HTMLElement): Cleanup {
  const onClick = (e: Event) => {
    const q = (e.target as HTMLElement).closest("[data-faq-toggle]");
    q?.parentElement?.classList.toggle("open");
  };
  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}

export function initFeatureTabs(root: HTMLElement): Cleanup {
  const onClick = (e: Event) => {
    const tab = (e.target as HTMLElement).closest<HTMLElement>("[data-tab]");
    if (!tab) return;
    root.querySelectorAll(".feature-tab").forEach((t) => t.classList.remove("active"));
    root.querySelectorAll(".feature-panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    root.querySelector(`#tab-${tab.dataset.tab}`)?.classList.add("active");
  };
  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}
