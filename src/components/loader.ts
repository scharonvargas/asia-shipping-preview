import gsap from 'gsap';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789°/';

function scrambleText(el: HTMLElement | null, finalText: string, durationMs = 680): void {
  if (!el) return;
  const start = performance.now();
  const frame = (now: number) => {
    const progress = Math.min((now - start) / durationMs, 1);
    const revealed = Math.floor(progress * finalText.length);
    let out = '';
    for (let i = 0; i < finalText.length; i++) {
      if (finalText[i] === ' ') {
        out += ' ';
      } else if (i < revealed) {
        out += finalText[i];
      } else {
        out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }
    }
    el.textContent = out;
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      el.textContent = finalText;
    }
  };
  requestAnimationFrame(frame);
}

/**
 * Seas Geosciences-inspired nautical compass radial iris loader.
 * Auto-reveals crisply in ~1.25s and never stalls if media/WebGL is slow.
 */
export function runPreloader(onReveal: () => void): void {
  const loader = document.getElementById('site-loader');
  if (!loader) {
    onReveal();
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    loader.classList.add('is-done');
    onReveal();
    return;
  }

  const counterEl = loader.querySelector<HTMLElement>('[data-loader-counter]');
  const topScramble = loader.querySelector<HTMLElement>('[data-scramble-top]');
  const bottomScramble = loader.querySelector<HTMLElement>('[data-scramble-bottom]');
  const chevronLeft = loader.querySelector<HTMLElement>('[data-chevron-left]');
  const chevronRight = loader.querySelector<HTMLElement>('[data-chevron-right]');
  const skipBtn = loader.querySelector<HTMLButtonElement>('[data-loader-skip]');

  scrambleText(topScramble, 'ASIA SHIPPING · DESDE 1996', 650);
  scrambleText(bottomScramble, 'TRAÇANDO ROTAS GLOBAIS · TOP 38', 850);

  let revealed = false;
  const finish = () => {
    if (revealed) return;
    revealed = true;
    const iris = { hide: -55 };
    gsap.to(iris, {
      hide: 118,
      duration: 0.85,
      ease: 'power3.inOut',
      onUpdate: () => {
        loader.style.setProperty('--hide', String(iris.hide));
      },
      onComplete: () => {
        loader.classList.add('is-done');
        onReveal();
      },
    });
  };

  skipBtn?.addEventListener('click', finish);

  const progress = { value: 0 };
  gsap.to(progress, {
    value: 100,
    duration: 1.05,
    ease: 'power2.inOut',
    onUpdate: () => {
      const v = Math.round(progress.value);
      if (counterEl) {
        counterEl.textContent = `${String(v).padStart(2, '0')}%`;
      }
      const offset = (70 - v) * 0.25;
      if (chevronLeft) chevronLeft.style.transform = `translateX(${-offset}px)`;
      if (chevronRight) chevronRight.style.transform = `translateX(${offset}px)`;
    },
    onComplete: () => {
      setTimeout(finish, 120);
    },
  });
}
