import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface ScrollNicheScene {
  id: string;
  trigger: string;
  endTrigger?: string;
  videoSrc: string;
  posterSrc: string;
  align: 'right' | 'left' | 'center';
  tag: string;
  coords: string;
  fromX: number;
  toX: number;
  fromY: number;
  toY: number;
  fromScale: number;
  toScale: number;
  fromRotate: number;
  toRotate: number;
  peakOpacity: number;
  innerScale?: number;
}

/**
 * Each scroll chapter owns a distinct non-overlapping section range so only
 * one choreographed niche video glides through the abyssal navy background at
 * a time, leaving sections with foreground videos (#topo, #solucoes, #corredores)
 * visually uncluttered while animating every scroll transition between them.
 */
const SCROLL_NICHE_SCENES: ScrollNicheScene[] = [
  {
    id: 'niche-port',
    trigger: '#posicionamento',
    videoSrc: './media/videos/maritime-port-cranes.mp4',
    posterSrc: './media/images/flanked-port-dusk.jpg',
    align: 'right',
    tag: '01 · TERMINAL PORTUÁRIO · 501.842 TEUs',
    coords: '31.23° N / 121.47° E',
    fromX: 11,
    toX: -7,
    fromY: 14,
    toY: -12,
    fromScale: 0.94,
    toScale: 1.09,
    fromRotate: 1.2,
    toRotate: -0.8,
    peakOpacity: 0.58,
  },
  {
    id: 'niche-air',
    trigger: '#escala',
    videoSrc: './media/videos/air-freight-cargo.mp4',
    posterSrc: './media/images/air-cargo-tarmac.jpg',
    align: 'left',
    tag: '02 · AÉREO & PART CHARTER · 17.431 T',
    coords: '50.03° N / 8.56° E · IATA',
    fromX: -12,
    toX: 9,
    fromY: 18,
    toY: -16,
    fromScale: 0.9,
    toScale: 1.12,
    fromRotate: -2,
    toRotate: 1.2,
    peakOpacity: 0.56,
  },
  {
    id: 'niche-road',
    trigger: '#tecnologia',
    videoSrc: './media/videos/road-intermodal-corridor.mp4',
    posterSrc: './media/images/global-corridor-asia.jpg',
    align: 'right',
    tag: '03 · INTERMODAL & TERMINAIS · OTM',
    coords: '22.90° S / 47.06° W · HUB SP',
    fromX: 12,
    toX: -5,
    fromY: 12,
    toY: -12,
    fromScale: 0.95,
    toScale: 1.08,
    fromRotate: 0.8,
    toRotate: -0.6,
    peakOpacity: 0.55,
  },
  {
    id: 'niche-pharma',
    trigger: '#pharma-hub',
    videoSrc: './media/videos/pharma-coldchain-lab.mp4',
    posterSrc: './media/images/pharma-hub-frankfurt.jpg',
    align: 'left',
    tag: '04 · FRANKFURT PHARMA HUB · -80°C GDP',
    coords: '50.03° N / 8.56° E · FRA',
    fromX: -10,
    toX: 6,
    fromY: 12,
    toY: -10,
    fromScale: 0.95,
    toScale: 1.1,
    fromRotate: -0.8,
    toRotate: 0.7,
    peakOpacity: 0.58,
  },
  {
    id: 'niche-project',
    trigger: '#certificacoes',
    videoSrc: './media/videos/project-cargo-heavylift.mp4',
    posterSrc: './media/images/cargo-project-deck.jpg',
    align: 'right',
    tag: '05 · CARGA PROJETO · HEAVY-LIFT',
    coords: '25.51° S / 48.52° W · BREAKBULK',
    fromX: 10,
    toX: -6,
    fromY: 16,
    toY: -14,
    fromScale: 0.94,
    toScale: 1.08,
    fromRotate: 1,
    toRotate: -0.8,
    peakOpacity: 0.56,
  },
  {
    id: 'niche-corridor',
    trigger: '#esg-imprensa',
    endTrigger: '#contato',
    videoSrc: './media/videos/hero-ocean-vessel.mp4',
    posterSrc: './media/images/global-corridor-asia.jpg',
    align: 'center',
    tag: '06 · CORREDOR CHINA–BRASIL · +333 MIL TEUs',
    coords: '23.96° S / 46.33° W · SANTOS',
    fromX: 0,
    toX: 0,
    fromY: 14,
    toY: -6,
    fromScale: 1.0,
    toScale: 1.12,
    fromRotate: 0,
    toRotate: 0,
    peakOpacity: 0.52,
    innerScale: 1.14,
  },
];

/**
 * Scroll-choreographed niche video layer floating organically inside
 * the existing abyssal maritime background (zero opaque boxes, feathered
 * masks + lighten blending so dark pixels dissolve into #051434).
 */
export function initScrollNicheVideos(): void {
  const stage = document.getElementById('scroll-niche-stage');
  if (!stage) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 768px)').matches;

  stage.innerHTML = SCROLL_NICHE_SCENES.map(
    (scene) => `
      <div
        class="niche-float niche-float--${scene.align}"
        data-niche-scene="${scene.id}"
        aria-hidden="true"
      >
        <div class="niche-float__aura"></div>
        <div class="niche-float__mask">
          <video
            class="niche-float__video"
            muted
            loop
            playsinline
            preload="metadata"
            poster="${scene.posterSrc}"
            style="${scene.innerScale ? `transform: scale(${scene.innerScale});` : ''}"
          >
            <source src="${scene.videoSrc}" type="video/mp4" />
          </video>
        </div>
        <div class="niche-float__hud">
          <span class="niche-float__dot"></span>
          <span class="niche-float__tag">${scene.tag}</span>
          <span class="niche-float__coords">${scene.coords}</span>
        </div>
      </div>
    `
  ).join('');

  const activeVideos = new Set<HTMLVideoElement>();

  const safePlay = (video: HTMLVideoElement) => {
    if (reducedMotion) return;
    activeVideos.add(video);
    if (video.paused) {
      video.playbackRate = 0.9;
      video.play().catch(() => {
        // Autoplay fallback stays safely on poster
      });
    }
  };

  const safePause = (video: HTMLVideoElement) => {
    activeVideos.delete(video);
    if (!video.paused) {
      video.pause();
    }
  };

  // Subtle scroll-velocity response: active floating videos softly accelerate while scrolling
  let velocityDecayTimer = 0;
  let lastScrollY = window.scrollY;
  let lastScrollTime = performance.now();

  if (!reducedMotion) {
    window.addEventListener(
      'scroll',
      () => {
        const now = performance.now();
        const dy = Math.abs(window.scrollY - lastScrollY);
        const dt = Math.max(now - lastScrollTime, 16);
        const speed = dy / dt;
        lastScrollY = window.scrollY;
        lastScrollTime = now;

        const targetRate = Math.min(1.45, 0.9 + speed * 0.28);
        activeVideos.forEach((v) => {
          v.playbackRate = targetRate;
        });

        window.clearTimeout(velocityDecayTimer);
        velocityDecayTimer = window.setTimeout(() => {
          activeVideos.forEach((v) => {
            v.playbackRate = 0.9;
          });
        }, 180);
      },
      { passive: true }
    );
  }

  SCROLL_NICHE_SCENES.forEach((scene) => {
    const el = stage.querySelector<HTMLElement>(`[data-niche-scene="${scene.id}"]`);
    const video = el?.querySelector<HTMLVideoElement>('video') ?? null;
    const startEl = document.querySelector<HTMLElement>(scene.trigger);
    const endEl = scene.endTrigger ? document.querySelector<HTMLElement>(scene.endTrigger) : startEl;
    if (!el || !video || !startEl) return;

    const peakOpacity = isMobile ? scene.peakOpacity * 0.65 : scene.peakOpacity;

    gsap.set(el, {
      opacity: 0,
      xPercent: scene.align === 'center' ? -50 : scene.fromX,
      yPercent: scene.fromY,
      scale: scene.fromScale,
      rotation: scene.fromRotate,
    });

    if (reducedMotion) {
      ScrollTrigger.create({
        trigger: startEl,
        endTrigger: endEl ?? startEl,
        start: 'top 80%',
        end: 'bottom 20%',
        onToggle: (self) => {
          gsap.to(el, { opacity: self.isActive ? peakOpacity * 0.75 : 0, duration: 0.3 });
        },
      });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: startEl,
        endTrigger: endEl ?? startEl,
        start: 'top 88%',
        end: 'bottom 12%',
        scrub: 0.55,
        onToggle: (self) => {
          el.classList.toggle('is-active', self.isActive);
          if (self.isActive) {
            safePlay(video);
          } else {
            safePause(video);
          }
        },
      },
    });

    tl.to(
      el,
      {
        opacity: peakOpacity,
        duration: 0.22,
        ease: 'power2.out',
      },
      0
    )
      .to(
        el,
        {
          opacity: peakOpacity * 0.94,
          duration: 0.56,
          ease: 'none',
        },
        0.22
      )
      .to(
        el,
        {
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in',
        },
        0.78
      )
      .to(
        el,
        {
          xPercent: scene.align === 'center' ? -50 : scene.toX,
          yPercent: scene.toY,
          scale: scene.toScale,
          rotation: scene.toRotate,
          duration: 1,
          ease: 'none',
        },
        0
      );
  });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
