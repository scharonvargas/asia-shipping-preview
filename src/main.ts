import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import {
  ALTIMETER_WAYPOINTS,
  CERTIFICATIONS,
  CONTACT_REGIONS,
  MARITIME_CORRIDORS,
  MENU_SECTIONS,
  MILESTONE_CARDS,
  MULTIMODAL_SLIDES,
  OFFICE_REGIONS,
  OFFICIAL_LANGUAGES,
  STEP_METRICS,
  TECH_TABS,
} from './data/asiaShipping';
import { createAmbientSoundController } from './components/ambientAudio';
import { runPreloader } from './components/loader';
import { initScrollNicheVideos } from './components/scrollNicheVideos';
import { initWebGLBackdrop } from './components/webglBackdrop';

gsap.registerPlugin(ScrollTrigger);

const RETICLE_SVG = `<svg class="reticle-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1V15M1 8H15" stroke="currentColor" stroke-width="1.4"/></svg>`;

function bindVideoFadeIn(video: HTMLVideoElement | null): void {
  if (!video) return;
  const reveal = () => {
    video.classList.add('is-ready');
    video.style.opacity = '1';
  };
  if (video.readyState >= 2) {
    reveal();
  }
  video.addEventListener('loadeddata', reveal);
  video.addEventListener('canplay', reveal);
  video.addEventListener('error', () => {
    video.style.opacity = '0';
  });
}

function renderSteps(): void {
  const grid = document.getElementById('steps-grid');
  if (!grid) return;
  grid.innerHTML = STEP_METRICS.map(
    (item) => `
      <article class="step-card" data-step-reveal>
        <div class="step-card__top">
          <span>[ ${item.index} ]</span>
          <span>${item.eyebrow}</span>
        </div>
        <div class="step-card__value">${item.value}</div>
        <h3 class="step-card__title">${item.title}</h3>
        <p class="step-card__desc">${item.description}</p>
      </article>
    `
  ).join('');
}

function renderCertifications(): void {
  const grid = document.getElementById('cert-grid');
  if (!grid) return;
  grid.innerHTML = CERTIFICATIONS.map(
    (c) => `
      <article class="cert-card">
        <span class="cert-card__code">[ ${c.code} ]</span>
        <h3 class="cert-card__title">${c.title}</h3>
        <p class="cert-card__scope">${c.scope}</p>
      </article>
    `
  ).join('');
}

function renderAltimeter(): { update: (progress: number) => void } {
  const left = document.getElementById('altimetre-left');
  const right = document.getElementById('altimetre-right');
  if (!left || !right) return { update: () => {} };

  left.innerHTML = ALTIMETER_WAYPOINTS.map(
    (w, i) => `<div class="altimetre__tick" data-alt-idx="${i}"><span>${w.label}</span></div>`
  ).join('');

  right.innerHTML = ALTIMETER_WAYPOINTS.map(
    (w, i) => `<div class="altimetre__tick" data-alt-idx="${i}"><span>${w.tag}</span></div>`
  ).join('');

  const leftTicks = Array.from(left.querySelectorAll<HTMLElement>('.altimetre__tick'));
  const rightTicks = Array.from(right.querySelectorAll<HTMLElement>('.altimetre__tick'));
  const tickHeight = 92;
  const maxTravel = (ALTIMETER_WAYPOINTS.length - 1) * tickHeight;

  const update = (progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    const offset = -clamped * maxTravel - tickHeight * 0.5;
    left.style.transform = `translate3d(0, ${offset}px, 0)`;
    right.style.transform = `translate3d(0, ${offset}px, 0)`;

    const activeIdx = Math.round(clamped * (ALTIMETER_WAYPOINTS.length - 1));
    leftTicks.forEach((t, i) => t.classList.toggle('is-near', i === activeIdx));
    rightTicks.forEach((t, i) => t.classList.toggle('is-near', i === activeIdx));
  };

  update(0);
  return { update };
}

function initMultimodalCarousel(openSolutionSpec: (slideId: string) => void): { goToSlide: (id: string) => void } {
  const pillsEl = document.getElementById('carousel-pills');
  const panelEl = document.getElementById('carousel-panel');
  const counterEl = document.getElementById('carousel-counter');
  const posterEl = document.getElementById('carousel-poster') as HTMLImageElement | null;
  const videoEl = document.getElementById('carousel-video') as HTMLVideoElement | null;
  const hudTag = document.getElementById('carousel-hud-tag');
  const hudCoords = document.getElementById('carousel-hud-coords');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  let activeIndex = 0;

  const renderPills = () => {
    if (!pillsEl) return;
    pillsEl.innerHTML = MULTIMODAL_SLIDES.map(
      (s, i) => `
        <button
          type="button"
          class="carousel-pill ${i === activeIndex ? 'is-active' : ''}"
          role="tab"
          aria-selected="${i === activeIndex}"
          data-slide-idx="${i}"
        >
          [${s.index}] ${s.accentWord}
        </button>
      `
    ).join('');

    pillsEl.querySelectorAll<HTMLButtonElement>('[data-slide-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slideIdx);
        if (!Number.isNaN(idx)) setSlide(idx);
      });
    });
  };

  const setSlide = (idx: number) => {
    activeIndex = (idx + MULTIMODAL_SLIDES.length) % MULTIMODAL_SLIDES.length;
    const slide = MULTIMODAL_SLIDES[activeIndex];

    if (counterEl) {
      counterEl.textContent = `${slide.index} / 0${MULTIMODAL_SLIDES.length}`;
    }
    if (hudTag) hudTag.textContent = slide.tag;
    if (hudCoords) hudCoords.textContent = slide.coordinates;
    if (posterEl) {
      posterEl.src = slide.posterSrc;
      posterEl.alt = slide.title;
    }

    if (videoEl) {
      videoEl.style.opacity = '0';
      videoEl.style.transform = slide.videoSrc.includes('hero-ocean-vessel') ? 'scale(1.11)' : 'scale(1)';
      videoEl.poster = slide.posterSrc;
      videoEl.src = slide.videoSrc;
      videoEl.load();
      videoEl.play().catch(() => {
        // Poster remains visible seamlessly if autoplay or file is pending
      });
    }

    if (panelEl) {
      const highlightedTitle = slide.title.replace(
        slide.accentWord,
        `<span class="accent">${slide.accentWord}</span>`
      );
      panelEl.innerHTML = `
        <div>
          <span class="eyebrow">${slide.index} · ${slide.tag}</span>
          <h3 class="gl-panel__title">${highlightedTitle}</h3>
          <p class="body-copy" style="margin-top:0.85rem; font-size:0.93rem;">${slide.description}</p>
        </div>

        <div class="gl-panel__metrics">
          ${slide.metrics
            .map(
              (m) => `
                <div>
                  <span class="gl-metric-label">${m.label}</span>
                  <span class="gl-metric-val">${m.value}</span>
                </div>
              `
            )
            .join('')}
        </div>

        <ul class="gl-panel__bullets">
          ${slide.capabilities.slice(0, 3).map((cap) => `<li>${RETICLE_SVG}<span>${cap}</span></li>`).join('')}
        </ul>

        <div class="gl-panel__footer">
          <button type="button" class="pill-btn" data-spec-id="${slide.id}">
            <span>Ficha Técnica Completa</span>
            <span class="pill-btn__circle" aria-hidden="true">→</span>
          </button>
          <button type="button" class="pill-btn pill-btn--ghost" data-open-contact>
            Cotar Operação
          </button>
        </div>
      `;

      panelEl.querySelector<HTMLButtonElement>('[data-spec-id]')?.addEventListener('click', () => {
        openSolutionSpec(slide.id);
      });
      panelEl.querySelector<HTMLButtonElement>('[data-open-contact]')?.addEventListener('click', () => {
        openModal('contact-modal');
      });
    }

    renderPills();
  };

  bindVideoFadeIn(videoEl);
  prevBtn?.addEventListener('click', () => setSlide(activeIndex - 1));
  nextBtn?.addEventListener('click', () => setSlide(activeIndex + 1));

  setSlide(0);

  return {
    goToSlide: (id: string) => {
      const idx = MULTIMODAL_SLIDES.findIndex((s) => s.id === id);
      if (idx >= 0) setSlide(idx);
    },
  };
}

function initTechSwitcher(): { selectTab: (id: string) => void } {
  const tabsEl = document.getElementById('tech-tabs');
  const panelEl = document.getElementById('tech-panel');
  const imgEl = document.getElementById('tech-media-img') as HTMLImageElement | null;
  const kpiVal = document.getElementById('tech-kpi-val');
  const kpiLabel = document.getElementById('tech-kpi-label');

  let activeId = TECH_TABS[0].id;

  const render = () => {
    const tab = TECH_TABS.find((t) => t.id === activeId) ?? TECH_TABS[0];

    if (tabsEl) {
      tabsEl.innerHTML = TECH_TABS.map(
        (t) => `
          <button
            type="button"
            class="switcher-tab ${t.id === tab.id ? 'is-active' : ''}"
            role="tab"
            aria-selected="${t.id === tab.id}"
            data-tech-id="${t.id}"
          >
            ${t.label}
          </button>
        `
      ).join('');

      tabsEl.querySelectorAll<HTMLButtonElement>('[data-tech-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.dataset.techId) {
            activeId = btn.dataset.techId;
            render();
          }
        });
      });
    }

    if (panelEl) {
      panelEl.innerHTML = `
        <span class="mono-caption" style="color:var(--coral-250); display:block; margin-bottom:0.55rem;">${tab.eyebrow}</span>
        <h3 class="switcher-headline">${tab.headline}</h3>
        <p class="body-copy" style="font-size:0.94rem;">${tab.summary}</p>
        <div class="switcher-features">
          ${tab.features
            .map(
              (f) => `
                <div class="switcher-feature-row">
                  <h4>${f.title}</h4>
                  <p>${f.detail}</p>
                </div>
              `
            )
            .join('')}
        </div>
        <a href="${tab.ctaHref}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn--lg">
          <span>${tab.ctaLabel}</span>
          <span class="pill-btn__circle" aria-hidden="true">↗</span>
        </a>
      `;
    }

    if (imgEl) {
      imgEl.src = tab.imageSrc;
      imgEl.alt = tab.imageAlt;
    }
    if (kpiVal) kpiVal.textContent = tab.kpiValue;
    if (kpiLabel) kpiLabel.textContent = tab.kpiLabel;
  };

  render();

  return {
    selectTab: (id: string) => {
      activeId = id;
      render();
    },
  };
}

function initNetworkAndSchedule(): { showScheduleTab: () => void } {
  const paneOffices = document.getElementById('explorer-pane-offices');
  const paneSchedule = document.getElementById('explorer-pane-schedule');
  const tabBtns = document.querySelectorAll<HTMLButtonElement>('[data-explorer-tab]');
  const regionFilters = document.getElementById('region-filters');
  const officeList = document.getElementById('office-list');
  const mapNodesLayer = document.getElementById('map-nodes-layer');
  const mapCoords = document.getElementById('map-selected-coords');
  const scheduleGrid = document.getElementById('schedule-grid');
  const corridorBtns = document.querySelectorAll<HTMLButtonElement>('[data-corridor-filter]');

  let activeRegionId = OFFICE_REGIONS[0].id;

  const setExplorerTab = (tab: 'offices' | 'schedule') => {
    tabBtns.forEach((btn) => {
      const isActive = btn.dataset.explorerTab === tab;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    if (paneOffices) paneOffices.hidden = tab !== 'offices';
    if (paneSchedule) paneSchedule.hidden = tab !== 'schedule';
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setExplorerTab(btn.dataset.explorerTab === 'schedule' ? 'schedule' : 'offices');
    });
  });

  const renderRegions = () => {
    const region = OFFICE_REGIONS.find((r) => r.id === activeRegionId) ?? OFFICE_REGIONS[0];

    if (mapCoords) {
      mapCoords.textContent = `${region.hubCoordinates} · ${region.label.toUpperCase()}`;
    }

    if (regionFilters) {
      regionFilters.innerHTML = OFFICE_REGIONS.map(
        (r) => `
          <button
            type="button"
            class="carousel-pill ${r.id === region.id ? 'is-active' : ''}"
            data-region-id="${r.id}"
          >
            ${r.label} (${r.count.split(' ')[0]})
          </button>
        `
      ).join('');

      regionFilters.querySelectorAll<HTMLButtonElement>('[data-region-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.dataset.regionId) {
            activeRegionId = btn.dataset.regionId;
            renderRegions();
          }
        });
      });
    }

    if (officeList) {
      officeList.innerHTML = region.cities
        .map(
          (c) => `
            <div class="office-item">
              <strong>${c.name}</strong>
              <span>${c.country}</span>
              ${c.detail ? `<p>${c.detail}</p>` : ''}
            </div>
          `
        )
        .join('');
    }

    if (mapNodesLayer) {
      mapNodesLayer.innerHTML = OFFICE_REGIONS.map((r) => {
        const cx = (r.mapX / 100) * 800;
        const cy = (r.mapY / 100) * 400;
        const active = r.id === region.id;
        return `
          <g class="map-node ${active ? 'is-active' : ''}" data-map-region="${r.id}" tabindex="0" role="button" aria-label="Selecionar região ${r.label}">
            <circle class="map-node__pulse" cx="${cx}" cy="${cy}" r="${active ? 11 : 7}" />
            <circle cx="${cx}" cy="${cy}" r="${active ? 6 : 4.2}" fill="${active ? '#f26e4e' : '#ffffff'}" stroke="#051434" stroke-width="1.5" />
            <text x="${cx + 10}" y="${cy + 4}" fill="${active ? '#ffb09d' : 'rgba(255,255,255,0.72)'}" font-family="'JetBrains Mono', monospace" font-size="10">${r.label.toUpperCase()}</text>
          </g>
        `;
      }).join('');

      mapNodesLayer.querySelectorAll<SVGGElement>('[data-map-region]').forEach((node) => {
        const select = () => {
          if (node.dataset.mapRegion) {
            activeRegionId = node.dataset.mapRegion;
            renderRegions();
          }
        };
        node.addEventListener('click', select);
        node.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            select();
          }
        });
      });
    }
  };

  const renderCorridors = (prefix = 'all') => {
    if (!scheduleGrid) return;
    const filtered =
      prefix === 'all'
        ? MARITIME_CORRIDORS
        : MARITIME_CORRIDORS.filter((c) => c.originCode.startsWith(prefix));

    scheduleGrid.innerHTML = filtered
      .map(
        (c) => `
          <article class="corridor-card">
            <div class="corridor-card__route">
              <span>${c.originCode} → ${c.destinationCode}</span>
              <span>${c.transitWindow}</span>
            </div>
            <h4 class="corridor-card__title">${c.origin} → ${c.destination}</h4>
            <p class="body-copy" style="font-size:0.84rem;">${c.highlight}</p>
            <span class="mono-caption">${c.frequency}</span>
            <div class="corridor-tags">
              ${c.modes.map((m) => `<span class="corridor-tag">${m}</span>`).join('')}
            </div>
          </article>
        `
      )
      .join('');
  };

  corridorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      corridorBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCorridors(btn.dataset.corridorFilter || 'all');
    });
  });

  renderRegions();
  renderCorridors('all');

  return {
    showScheduleTab: () => setExplorerTab('schedule'),
  };
}

function initMilestonesCarousel(): void {
  const track = document.getElementById('milestone-track');
  const prevBtn = document.getElementById('milestone-prev');
  const nextBtn = document.getElementById('milestone-next');
  if (!track) return;

  track.innerHTML = MILESTONE_CARDS.map(
    (card, i) => `
      <article class="milestone-card ${i === 0 ? 'is-active' : ''}" data-milestone-idx="${i}">
        <div class="milestone-card__img-wrap">
          <img src="${card.imageSrc}" alt="${card.imageAlt}" loading="lazy" />
          <div class="milestone-card__overlay">
            <div class="milestone-card__meta">
              <span>[ ${card.category} ]</span>
              <span>${card.date}</span>
            </div>
            <div>
              <h3 class="milestone-card__title">${card.title}</h3>
              <p class="milestone-card__summary">${card.summary}</p>
              <span class="milestone-card__metric">${card.metric}</span>
            </div>
          </div>
        </div>
      </article>
    `
  ).join('');

  const cards = Array.from(track.querySelectorAll<HTMLElement>('.milestone-card'));
  let activeIdx = 0;

  const focusCard = (idx: number) => {
    activeIdx = Math.max(0, Math.min(cards.length - 1, idx));
    cards.forEach((c, i) => c.classList.toggle('is-active', i === activeIdx));
    cards[activeIdx]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  cards.forEach((card, i) => {
    card.addEventListener('click', () => focusCard(i));
  });

  prevBtn?.addEventListener('click', () => focusCard(activeIdx - 1));
  nextBtn?.addEventListener('click', () => focusCard(activeIdx + 1));

  // Highlight centered card on manual scroll
  let scrollTimer = 0;
  track.addEventListener(
    'scroll',
    () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closest = 0;
        let minDist = Infinity;
        cards.forEach((c, i) => {
          const cardCenter = c.offsetLeft + c.offsetWidth / 2;
          const dist = Math.abs(trackCenter - cardCenter);
          if (dist < minDist) {
            minDist = dist;
            closest = i;
          }
        });
        activeIdx = closest;
        cards.forEach((c, i) => c.classList.toggle('is-active', i === activeIdx));
      }, 60);
    },
    { passive: true }
  );
}

function openModal(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initModalsAndMenu(
  carouselApi: { goToSlide: (id: string) => void },
  techApi: { selectTab: (id: string) => void },
  networkApi: { showScheduleTab: () => void },
  lenis: Lenis | null
): { openSolutionSpec: (slideId: string) => void } {
  const menuEl = document.getElementById('site-menu');
  const openBtn = document.getElementById('menu-open-btn');
  const closeBtn = document.getElementById('menu-close-btn');
  const navList = document.getElementById('menu-nav-list');
  const previewImg = document.getElementById('menu-preview-img') as HTMLImageElement | null;
  const previewCaption = document.getElementById('menu-preview-caption');
  const langsEl = document.getElementById('menu-langs');

  const scrollToTarget = (selector: string) => {
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -64, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const setMenuOpen = (open: boolean) => {
    if (!menuEl || !openBtn) return;
    menuEl.classList.toggle('is-open', open);
    menuEl.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  openBtn?.addEventListener('click', () => setMenuOpen(true));
  closeBtn?.addEventListener('click', () => setMenuOpen(false));

  if (langsEl) {
    langsEl.innerHTML = OFFICIAL_LANGUAGES.map(
      (lang, i) => `<span class="${i === 0 ? 'is-current' : ''}">${lang}</span>`
    ).join(' · ');
  }

  if (navList) {
    navList.innerHTML = MENU_SECTIONS.map(
      (sec, idx) => `
        <li class="site-menu__item ${idx === 0 ? 'is-expanded is-active' : ''}" data-menu-idx="${idx}">
          <button type="button" class="site-menu__trigger" data-menu-trigger="${idx}">
            <span class="site-menu__trigger-left">
              <span class="site-menu__num">[${sec.num}]</span>
              <span class="site-menu__title">${sec.title}</span>
            </span>
            <span class="site-menu__plus" aria-hidden="true">${sec.children ? '+' : '→'}</span>
          </button>
          ${
            sec.children
              ? `<div class="site-menu__sublist">
                  <div class="site-menu__sublist-inner">
                    ${sec.children
                      .map(
                        (child) => `
                          <a
                            href="${child.href}"
                            class="site-menu__sublink"
                            data-menu-link
                            ${'slideId' in child && child.slideId ? `data-slide-jump="${child.slideId}"` : ''}
                            ${'techId' in child && child.techId ? `data-tech-jump="${child.techId}"` : ''}
                          >
                            ${child.label}
                          </a>
                        `
                      )
                      .join('')}
                  </div>
                </div>`
              : ''
          }
        </li>
      `
    ).join('');

    const items = Array.from(navList.querySelectorAll<HTMLLIElement>('.site-menu__item'));

    const updatePreview = (idx: number) => {
      const sec = MENU_SECTIONS[idx];
      if (!sec) return;
      items.forEach((it, i) => it.classList.toggle('is-active', i === idx));
      if (previewImg) previewImg.src = sec.previewImage;
      if (previewCaption) previewCaption.textContent = sec.previewCaption;
    };

    items.forEach((item, idx) => {
      const sec = MENU_SECTIONS[idx];
      item.addEventListener('mouseenter', () => updatePreview(idx));
      item.querySelector<HTMLButtonElement>('[data-menu-trigger]')?.addEventListener('click', () => {
        updatePreview(idx);
        if (sec.children) {
          item.classList.toggle('is-expanded');
        } else {
          setMenuOpen(false);
          scrollToTarget(sec.href);
        }
      });
    });

    navList.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href') || '#topo';
        if (link.dataset.slideJump) carouselApi.goToSlide(link.dataset.slideJump);
        if (link.dataset.techJump) techApi.selectTab(link.dataset.techJump);
        setMenuOpen(false);
        scrollToTarget(href);
      });
    });
  }

  document.querySelector<HTMLAnchorElement>('[data-menu-jump-schedule]')?.addEventListener('click', (e) => {
    e.preventDefault();
    setMenuOpen(false);
    networkApi.showScheduleTab();
    scrollToTarget('#corredores');
  });

  // Contact modal region dropdown
  const regionSelect = document.getElementById('q-region') as HTMLSelectElement | null;
  if (regionSelect) {
    regionSelect.innerHTML = CONTACT_REGIONS.map((r) => `<option value="${r}">${r}</option>`).join('');
  }

  document.querySelectorAll<HTMLElement>('[data-open-contact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMenuOpen(false);
      openModal('contact-modal');
    });
  });

  document.querySelectorAll<HTMLElement>('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.closeModal;
      if (targetId) closeModal(targetId);
    });
  });

  ['solution-modal', 'contact-modal'].forEach((id) => {
    const backdrop = document.getElementById(id);
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(id);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      closeModal('solution-modal');
      closeModal('contact-modal');
    }
  });

  const quoteForm = document.getElementById('quote-form') as HTMLFormElement | null;
  const quoteFeedback = document.getElementById('quote-feedback');
  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(quoteForm);
    const name = String(data.get('name') || '').trim();
    const region = String(data.get('region') || 'Brasil');
    const service = String(data.get('service') || 'Logística Integrada');
    if (quoteFeedback) {
      quoteFeedback.hidden = false;
      quoteFeedback.textContent = `Solicitação preparada para ${name} — unidade ${region} (${service}). Para envio direto imediato, nossa equipe também atende em comunicacao@br-asgroup.com.`;
    }
    quoteForm.reset();
  });

  const openSolutionSpec = (slideId: string) => {
    const slide = MULTIMODAL_SLIDES.find((s) => s.id === slideId);
    const body = document.getElementById('solution-modal-body');
    if (!slide || !body) return;

    body.innerHTML = `
      <span class="eyebrow">${slide.index} · ${slide.tag}</span>
      <h2 class="display-md" id="solution-modal-title" style="font-size: var(--fs-2xl); margin-top: 0.75rem;">
        ${slide.title}
      </h2>
      <p class="mono-caption" style="color:var(--coral-250); margin-top:0.55rem;">${slide.coordinates}</p>
      <p class="body-copy" style="margin-top:1.1rem;">${slide.description}</p>

      <div class="gl-panel__metrics" style="margin-block:1.5rem;">
        ${slide.metrics
          .map(
            (m) => `
              <div>
                <span class="gl-metric-label">${m.label}</span>
                <span class="gl-metric-val">${m.value}</span>
              </div>
            `
          )
          .join('')}
      </div>

      <h3 class="mono-caption" style="color:var(--coral-400); margin-bottom:0.8rem;">ESCOPO OPERACIONAL</h3>
      <ul class="gl-panel__bullets" style="margin-bottom:1.5rem;">
        ${slide.capabilities.map((cap) => `<li>${RETICLE_SVG}<span>${cap}</span></li>`).join('')}
      </ul>

      <h3 class="mono-caption" style="color:var(--coral-400); margin-bottom:0.65rem;">SETORES ATENDIDOS</h3>
      <div class="corridor-tags" style="margin-bottom:1.75rem;">
        ${slide.sectors.map((s) => `<span class="corridor-tag">${s}</span>`).join('')}
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.85rem;">
        <button type="button" class="pill-btn pill-btn--lg" id="spec-open-quote">
          <span>Solicitar Cotação Especializada</span>
          <span class="pill-btn__circle" aria-hidden="true">→</span>
        </button>
      </div>
    `;

    body.querySelector<HTMLButtonElement>('#spec-open-quote')?.addEventListener('click', () => {
      closeModal('solution-modal');
      openModal('contact-modal');
    });

    openModal('solution-modal');
  };

  return { openSolutionSpec };
}

function initScrollChoreography(altimeter: { update: (progress: number) => void }): Lenis | null {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis: Lenis | null = null;

  if (!reducedMotion) {
    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Smooth anchor scrolling for in-page links
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -64, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Sync Altimeter + Hero Live Coordinates on Scroll
  const coordsEl = document.getElementById('live-coords');
  const coordStages = [
    '23.9608° S / 46.3336° W · SANTOS ↔ SHANGHAI',
    '31.2304° N / 121.4737° E · SHANGHAI · +333 MIL TEUs',
    '19.0760° N / 72.8777° E · MUMBAI / NHAVA SHEVA',
    '50.0379° N / 8.5622° E · FRANKFURT PHARMA HUB (-80°C)',
    '25.7617° N / 80.1918° W · MIAMI · CTPAT & IATA',
  ];

  const onScroll = () => {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const p = window.scrollY / maxScroll;
    altimeter.update(p);
    if (coordsEl) {
      const idx = Math.min(coordStages.length - 1, Math.floor(p * coordStages.length));
      coordsEl.textContent = coordStages[idx];
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!reducedMotion) {
    // Scroll-activated glow intensity on <glow-image> frames
    document.querySelectorAll<HTMLElement>('[data-glow-scroll]').forEach((frame) => {
      gsap.fromTo(
        frame,
        { '--glow-opacity': 0.25 },
        {
          '--glow-opacity': 0.92,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: frame,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    });

    // Subtle rising reveal for staggered step cards
    gsap.from('[data-step-reveal]', {
      y: 36,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#steps-grid',
        start: 'top 78%',
        once: true,
      },
    });
  }

  return lenis;
}

function animateHeroEntrance(): void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  gsap.from('.hero__title .reveal-line > span', {
    yPercent: 105,
    opacity: 0,
    duration: 1.05,
    stagger: 0.09,
    ease: 'power4.out',
  });

  gsap.from(['.hero__kicker', '.hero__coords', '.hero__right-meta'], {
    y: 22,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1,
    delay: 0.22,
    ease: 'power3.out',
  });
}

// Bootstrap Application
document.addEventListener('DOMContentLoaded', () => {
  const glCanvas = document.getElementById('gl-bg') as HTMLCanvasElement | null;
  if (glCanvas) {
    initWebGLBackdrop(glCanvas);
  }

  bindVideoFadeIn(document.getElementById('hero-video') as HTMLVideoElement | null);
  bindVideoFadeIn(document.getElementById('banner-video') as HTMLVideoElement | null);

  renderSteps();
  renderCertifications();
  const altimeter = renderAltimeter();
  const techApi = initTechSwitcher();
  const networkApi = initNetworkAndSchedule();
  initMilestonesCarousel();

  let openSpecRef: (slideId: string) => void = () => {};
  const carouselApi = initMultimodalCarousel((id) => openSpecRef(id));
  const lenis = initScrollChoreography(altimeter);
  initScrollNicheVideos();
  const { openSolutionSpec } = initModalsAndMenu(carouselApi, techApi, networkApi, lenis);
  openSpecRef = openSolutionSpec;

  createAmbientSoundController(document.getElementById('sound-toggle') as HTMLButtonElement | null);

  runPreloader(() => {
    animateHeroEntrance();
  });
});
