// Single Asset Map — Real Uploaded Thumbnails by Rehmat Ali
    const CONTACT_EMAIL = "rehmatiics@gmail.com";
    const INSTAGRAM_URL = "https://www.instagram.com/rehmat_creatives/";
    const FIVERR_URL = "https://www.fiverr.com/s/Dm5YQkV";

    const ASSETS = {
      cod: "images/thumb-cod.jpg",
      decode: "images/thumb-decode-beast.jpg",
      history: "images/thumb-history-pod.jpg",
      ctr: "images/thumb-mrbeast-ctr.jpg",
      podcast: "images/thumb-rahulmindset.jpg"
    };

    // External Behance Category URLs
    const EXTERNAL_CATEGORIES = {
      "ai-videos": {
        badge: "Behance · AI Videos",
        accent: "bg-[#4BB37E]",
        title: "AI Video Production & Visual Reels",
        desc: "Cinematic AI video scenes, visual hooks, and concept reels are hosted on Behance. Click below to view my Behance portfolio or DM @rehmat_creatives on Instagram for my latest AI video samples.",
        url: "https://www.behance.net/armaninsta", // <-- Replace with your future AI Videos Behance gallery URL
        cta: "Open AI Videos on Behance",
        highlights: ["AI Concept Reels", "YouTube Intros & B-Roll", "Short-Form Visual Hooks"]
      },
      "creative-post": {
        badge: "Behance · 50+ Designs",
        accent: "bg-amber-500",
        title: "50+ Social Media Posts Using Photoshop",
        desc: "Explore my full curated Behance gallery featuring 50+ high-impact social media creatives, brand posts, and promotional designs crafted in Adobe Photoshop.",
        url: "https://www.behance.net/gallery/231422777/50-Social-Media-Post-Using-Photshop-(2025-updated)",
        cta: "View Creative Posts on Behance",
        highlights: ["50+ Photoshop Creatives", "Brand Campaigns", "High-Engagement Social Layouts"]
      },
      "print-based": {
        badge: "Behance · Printable Works",
        accent: "bg-rose-500",
        title: "Printable Works — Brochures, Packaging & Print",
        desc: "Browse my complete print-ready graphic design collection on Behance covering commercial packaging, brochures, flyers, and brand print collaterals.",
        url: "https://www.behance.net/gallery/260458001/Printable-Works?platform=direct",
        cta: "View Print Works on Behance",
        highlights: ["Brochures & Catalogs", "Product Packaging", "Print-Ready Layouts"]
      }
    };

    const CATEGORIES = [
      { key: "thumbnail",     label: "Thumbnail",     sub: "16:9 High-CTR Vault",   icon: "image",        accent: "bg-[#2563EB]", isExternal: false },
      { key: "ai-videos",     label: "AI Videos",     sub: "Behance Showcase ↗",    icon: "clapperboard", accent: "bg-[#4BB37E]", isExternal: true },
      { key: "creative-post", label: "Creative Post", sub: "50+ Posts on Behance ↗", icon: "layout-grid", accent: "bg-amber-500", isExternal: true },
      { key: "print-based",   label: "Print Based",   sub: "Printable Works ↗",     icon: "package",      accent: "bg-rose-500",  isExternal: true }
    ];

    const THUMBNAIL_ITEMS = [
  {
    "id": 1,
    "num": "01",
    "title": "Call of Duty: Modern Warfare",
    "meta": "Gaming · Featured",
    "img": "images/thumb-cod.jpg",
    "note": "Military helicopter composite with dramatic rim lighting and subject depth."
  },
  {
    "id": 2,
    "num": "02",
    "title": "MrBeast Decoded",
    "meta": "Documentary · Featured",
    "img": "images/thumb-decode-beast.jpg",
    "note": "Magnifying-glass curiosity hook with red-string evidence board composition."
  },
  {
    "id": 3,
    "num": "03",
    "title": "MrBeast 35% CTR Case Study",
    "meta": "Creator Economy · Featured",
    "img": "images/thumb-mrbeast-ctr.jpg",
    "note": "Ultra-clean analytics card paired with expressive foreground lighting."
  },
  {
    "id": 4,
    "num": "04",
    "title": "Hidden History Podcast",
    "meta": "History Podcast · Featured",
    "img": "images/thumb-history-pod.jpg",
    "note": "Bold Hindi display typography balanced with dual historical portraits."
  },
  {
    "id": 5,
    "num": "05",
    "title": "RahulMindset Podcast Episode",
    "meta": "RahulMindset · Featured",
    "img": "images/thumb-rahulmindset.jpg",
    "note": "High-contrast red studio mood with instant emotional tension for podcast CTR."
  },
  {
    "id": 6,
    "num": "06",
    "title": "100% Free Caption",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-006.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 7,
    "num": "07",
    "title": "365 Days",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-007.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 8,
    "num": "08",
    "title": "ChatWaitv2",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-009.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 9,
    "num": "09",
    "title": "Free Fire India Thumbnail",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-010.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 10,
    "num": "10",
    "title": "GTA 6 Thumbnail",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-011.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 11,
    "num": "11",
    "title": "GTA 6 Content",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-012.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 12,
    "num": "12",
    "title": "Problem Solve Thumbnail",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-013.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 13,
    "num": "13",
    "title": "Proud",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-014.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 14,
    "num": "14",
    "title": "Roblox Thumbnail",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-015.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 15,
    "num": "15",
    "title": "Autism Awareness",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-016.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 16,
    "num": "16",
    "title": "CA Podcast Episode",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-017.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 17,
    "num": "17",
    "title": "Dr Prabhakar",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-018.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 18,
    "num": "18",
    "title": "Enny Mam Podcast",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-019.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 19,
    "num": "19",
    "title": "Fear of Failure",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-020.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 20,
    "num": "20",
    "title": "Funngro Episode 2",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-021.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 21,
    "num": "21",
    "title": "Hemant Sir Podcast",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-022.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 22,
    "num": "22",
    "title": "Kanatal",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-023.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 23,
    "num": "23",
    "title": "Part 1",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-025.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 24,
    "num": "24",
    "title": "Santosh Sir Podcast",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-026.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 25,
    "num": "25",
    "title": "Seema Podcast",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-027.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  },
  {
    "id": 26,
    "num": "26",
    "title": "Vineet Sir Podcast",
    "meta": "YouTube Thumbnail · 16:9",
    "img": "images/thumbnails/thumb-028.jpg",
    "note": "Custom high-CTR YouTube thumbnail designed by Rehmat Ali."
  }
];

    const HERO_THUMB_IDS = [1, 2, 3, 4, 5];

    // State
    let activeCategory = 'thumbnail';
    let searchQuery = '';
    let gridDensity = 3;
    let pageSize = 12;
    let visibleCount = 12;
    let filteredList = [];
    let currentModalIdx = 0;
    let ytPreviewActive = false;
    let mobileFanIndex = 2;

    let briefService = 'YouTube Thumbnail';
    let briefSpeed = 'Standard (24-48 hrs)';

    // DOM
    const heroDeckDesktop = document.getElementById('heroDeckDesktop');
    const heroDeckMobile = document.getElementById('heroDeckMobile');
    const categoryTabs = document.getElementById('categoryTabs');
    const thumbToolbar = document.getElementById('thumbToolbar');
    const portfolioGrid = document.getElementById('portfolioGrid');
    const externalShowcase = document.getElementById('externalShowcase');
    const vaultSearch = document.getElementById('vaultSearch');
    const densityButtons = document.querySelectorAll('.density-btn');
    const vaultCountText = document.getElementById('vaultCountText');
    const vaultProgressFill = document.getElementById('vaultProgressFill');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const showAllBtn = document.getElementById('showAllBtn');
    const paginationBar = document.getElementById('paginationBar');
    const emptyState = document.getElementById('emptyState');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const scrollProgress = document.getElementById('scrollProgress');

    // Scroll Progress Bar
    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const maxScroll = h.scrollHeight - h.clientHeight;
      const pct = maxScroll > 0 ? (h.scrollTop / maxScroll) * 100 : 0;
      scrollProgress.style.width = `${pct}%`;
    }, { passive: true });

    // Animated Count-Up Numbers
    function runCountUps() {
      document.querySelectorAll('.count-up').forEach(el => {
        const target = Number(el.dataset.target || 0);
        if (!target) return;
        let current = 0;
        const steps = 28;
        const inc = Math.max(1, target / steps);
        const timer = setInterval(() => {
          current += inc;
          if (current >= target) {
            el.textContent = String(target);
            clearInterval(timer);
          } else {
            el.textContent = String(Math.floor(current));
          }
        }, 28);
      });
    }

    // Subtle 3D Magnetic Tilt Effect on Desktop Cards
    function attachTiltEffect(selector) {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      document.querySelectorAll(selector).forEach(card => {
        if (card.dataset.tiltBound === '1') return;
        card.dataset.tiltBound = '1';
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const rx = (0.5 - py) * 11;
          const ry = (px - 0.5) * 11;
          card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
          card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }

    // 3D Hero Spatial Parallax + Z-Depth
    function initHero3DParallax() {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      const heroSec = document.getElementById('top');
      if (!heroSec || !heroDeckDesktop) return;
      heroSec.addEventListener('mousemove', (e) => {
        const rect = heroSec.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroDeckDesktop.style.transform = `perspective(1400px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
      });
      heroSec.addEventListener('mouseleave', () => {
        heroDeckDesktop.style.transform = '';
      });
    }

    // Magnetic Pull Effect for Primary CTA Buttons
    function initMagneticButtons() {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      document.querySelectorAll('.magnetic-btn').forEach(btn => {
        if (btn.dataset.magBound === '1') return;
        btn.dataset.magBound = '1';
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.03)`;
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
    }

    // Render Hero 16:9 Fanned Deck (Desktop + Interactive Rotated Mobile Fan)
    function renderHeroDeck() {
      const heroItems = HERO_THUMB_IDS.map(id => THUMBNAIL_ITEMS.find(t => t.id === id)).filter(Boolean);
      const desktopTransforms = [
        'rotate(-8deg) translateY(16px) translateZ(0px)',
        'rotate(-4deg) translateY(4px) translateZ(20px)',
        'rotate(0deg) translateY(-6px) translateZ(42px)',
        'rotate(4deg) translateY(4px) translateZ(20px)',
        'rotate(8deg) translateY(16px) translateZ(0px)'
      ];
      const desktopZ = ['z-10', 'z-20', 'z-30', 'z-20', 'z-10'];

      heroDeckDesktop.innerHTML = heroItems.map((item, i) => `
        <button type="button" data-hero-id="${item.id}" aria-label="Inspect ${item.title}"
          class="fan-thumb relative w-[205px] lg:w-[265px] aspect-video rounded-2xl overflow-hidden shadow-xl border-[2.5px] border-white dark:border-[#1E212B] cursor-pointer shrink-0 -mx-6 lg:-mx-8 ${desktopZ[i]}"
          style="transform: ${desktopTransforms[i]};">
          <img src="${item.img}" alt="${item.title}" class="w-full h-full object-cover" />
        </button>
      `).join('');

      heroDeckDesktop.querySelectorAll('[data-hero-id]').forEach(btn => {
        btn.addEventListener('click', () => openModalById(Number(btn.dataset.heroId)));
      });

      heroDeckMobile.innerHTML = heroItems.map((item, i) => `
        <button type="button" data-mobile-fan-idx="${i}" data-hero-id="${item.id}" aria-label="Preview ${item.title}"
          class="mobile-fan-card w-[68vw] max-w-[265px] aspect-video rounded-2xl overflow-hidden border-[2.5px] border-white dark:border-[#1E212B] cursor-pointer">
          <img src="${item.img}" alt="${item.title}" class="w-full h-full object-cover pointer-events-none" />
        </button>
      `).join('');

      heroDeckMobile.querySelectorAll('.mobile-fan-card').forEach(card => {
        card.addEventListener('click', () => {
          const idx = Number(card.dataset.mobileFanIdx);
          if (idx === mobileFanIndex) {
            openModalById(Number(card.dataset.heroId));
          } else {
            mobileFanIndex = idx;
            updateMobileFanPositions();
          }
        });
      });

      let touchStartX = 0;
      heroDeckMobile.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });

      heroDeckMobile.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 36) {
          mobileFanIndex = dx < 0
            ? (mobileFanIndex + 1) % heroItems.length
            : (mobileFanIndex - 1 + heroItems.length) % heroItems.length;
          updateMobileFanPositions();
        }
      }, { passive: true });

      const prevBtn = document.getElementById('mobileFanPrev');
      const nextBtn = document.getElementById('mobileFanNext');
      if (prevBtn) prevBtn.onclick = () => { mobileFanIndex = (mobileFanIndex - 1 + heroItems.length) % heroItems.length; updateMobileFanPositions(); };
      if (nextBtn) nextBtn.onclick = () => { mobileFanIndex = (mobileFanIndex + 1) % heroItems.length; updateMobileFanPositions(); };

      updateMobileFanPositions();
    }

    function updateMobileFanPositions() {
      const cards = heroDeckMobile.querySelectorAll('.mobile-fan-card');
      const total = cards.length;
      if (!total) return;

      cards.forEach((card, i) => {
        let offset = i - mobileFanIndex;
        if (offset > Math.floor(total / 2)) offset -= total;
        if (offset < -Math.floor(total / 2)) offset += total;

        const abs = Math.abs(offset);
        const tx = offset * 34;
        const ty = abs * 10;
        const rot = offset * 7;
        const scale = abs === 0 ? 1.03 : (abs === 1 ? 0.91 : 0.8);
        const z = 30 - abs * 8;
        const opacity = abs <= 2 ? 1 : 0;

        card.style.transform = `translate(-50%, -50%) translateX(${tx}px) translateY(${ty}px) rotate(${rot}deg) scale(${scale})`;
        card.style.zIndex = String(z);
        card.style.opacity = String(opacity);
        card.style.boxShadow = abs === 0
          ? '0 22px 38px -10px rgba(0, 0, 0, 0.34)'
          : '0 10px 22px -8px rgba(0, 0, 0, 0.22)';
      });

      const dotsWrap = document.getElementById('mobileFanDots');
      if (dotsWrap) {
        dotsWrap.innerHTML = Array.from({ length: total }).map((_, idx) => `
          <button type="button" data-dot-idx="${idx}" aria-label="Focus thumbnail ${idx + 1}"
            class="h-1.5 rounded-full transition-all ${idx === mobileFanIndex ? 'w-5 bg-[#111111] dark:bg-white' : 'w-1.5 bg-black/20 dark:bg-white/25'}"></button>
        `).join('');
        dotsWrap.querySelectorAll('[data-dot-idx]').forEach(dot => {
          dot.addEventListener('click', () => {
            mobileFanIndex = Number(dot.dataset.dotIdx);
            updateMobileFanPositions();
          });
        });
      }
    }

    // 4-Category Bento Tabs
    function renderCategoryTabs() {
      categoryTabs.innerHTML = CATEGORIES.map(cat => {
        const active = activeCategory === cat.key;
        const badgeText = cat.key === 'thumbnail' ? `${THUMBNAIL_ITEMS.length}+` : 'Behance ↗';
        return `
          <button type="button" data-cat="${cat.key}" role="tab" aria-selected="${active}"
            class="cat-tab text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 ${
              active
                ? 'bg-[#111111] dark:bg-white text-white dark:text-[#111111] border-transparent shadow-md -translate-y-0.5'
                : 'bg-[#F7F8FA] dark:bg-[#161922] text-[#111111] dark:text-white border-black/[0.06] dark:border-white/[0.07] hover:border-black/20 dark:hover:border-white/20'
            }">
            <div class="flex items-center justify-between gap-2 mb-1.5">
              <span class="inline-flex items-center gap-1.5 font-display font-bold text-[13.5px] sm:text-[15px]">
                <i data-lucide="${cat.icon}" class="w-4 h-4 ${active ? 'opacity-90' : 'opacity-70'}"></i>
                <span>${cat.label}</span>
              </span>
              <span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${
                active
                  ? 'bg-white/20 dark:bg-black/15 text-white dark:text-[#111111]'
                  : 'bg-black/[0.06] dark:bg-white/[0.08] text-[#555A64] dark:text-[#A3A8B3]'
              }">${badgeText}</span>
            </div>
            <div class="text-[11px] sm:text-[11.5px] ${active ? 'text-white/75 dark:text-[#111111]/70' : 'text-[#666A73] dark:text-[#8E95A4]'}">
              ${cat.sub}
            </div>
          </button>
        `;
      }).join('');

      categoryTabs.querySelectorAll('.cat-tab').forEach(btn => {
        btn.addEventListener('click', () => switchCategory(btn.dataset.cat));
      });
      if (window.lucide) lucide.createIcons();
    }

    function switchCategory(catKey) {
      activeCategory = catKey;
      visibleCount = pageSize;
      renderCategoryTabs();
      renderSelectedWork();
    }

    function updateGridClasses() {
      if (gridDensity === 2) {
        portfolioGrid.className = 'grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6';
      } else if (gridDensity === 4) {
        portfolioGrid.className = 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4';
      } else {
        portfolioGrid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5';
      }
    }

    function renderSelectedWork() {
      const catObj = CATEGORIES.find(c => c.key === activeCategory);

      if (catObj && catObj.isExternal) {
        const ext = EXTERNAL_CATEGORIES[activeCategory];
        thumbToolbar.classList.add('hidden');
        portfolioGrid.classList.add('hidden');
        emptyState.classList.add('hidden');
        paginationBar.classList.add('hidden');
        paginationBar.classList.remove('flex');
        externalShowcase.classList.remove('hidden');
        vaultCountText.textContent = `${catObj.label} · Hosted on Behance`;

        externalShowcase.innerHTML = `
          <div class="p-7 sm:p-10 rounded-3xl bg-[#F7F8FA] dark:bg-[#161922] border border-black/[0.07] dark:border-white/[0.08] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7">
            <div class="max-w-2xl">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${ext.accent} text-white text-xs font-semibold mb-4">
                ${ext.badge}
              </span>
              <h3 class="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-[#111111] dark:text-white">
                ${ext.title}
              </h3>
              <p class="mt-3 text-[14.5px] sm:text-[15px] leading-relaxed text-[#555A64] dark:text-[#A3A8B3]">
                ${ext.desc}
              </p>
              <div class="mt-5 flex flex-wrap gap-2">
                ${ext.highlights.map(h => `<span class="px-3 py-1 rounded-full bg-white dark:bg-[#111319] border border-black/[0.07] dark:border-white/[0.08] text-xs font-semibold text-[#111111] dark:text-white">${h}</span>`).join('')}
              </div>
            </div>

            <div class="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
              <a href="${ext.url}" target="_blank" rel="noopener noreferrer"
                 class="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-[14px] font-semibold shadow-md hover:scale-[1.02] transition-transform">
                <span>${ext.cta}</span>
                <i data-lucide="external-link" class="w-4 h-4"></i>
              </a>
              <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer"
                 class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-[#111319] border border-black/[0.09] dark:border-white/[0.1] text-[13.5px] font-semibold text-[#111111] dark:text-white hover:bg-[#ECEEF2] dark:hover:bg-[#1E222E] transition-colors">
                <i data-lucide="instagram" class="w-4 h-4 text-pink-500"></i>
                <span>DM @rehmat_creatives</span>
              </a>
            </div>
          </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
      }

      externalShowcase.classList.add('hidden');
      thumbToolbar.classList.remove('hidden');
      portfolioGrid.classList.remove('hidden');

      const q = searchQuery.trim().toLowerCase();
      filteredList = THUMBNAIL_ITEMS.filter(item => {
        if (!q) return true;
        return item.title.toLowerCase().includes(q) ||
               item.meta.toLowerCase().includes(q) ||
               item.num.includes(q);
      });

      const total = filteredList.length;
      const shownItems = filteredList.slice(0, visibleCount);
      const compact = gridDensity === 4;

      if (total === 0) {
        portfolioGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        paginationBar.classList.add('hidden');
        paginationBar.classList.remove('flex');
        vaultCountText.textContent = '0 thumbnails found';
        return;
      }

      emptyState.classList.add('hidden');
      updateGridClasses();

      portfolioGrid.innerHTML = shownItems.map((item, idx) => `
        <article data-filtered-idx="${idx}"
          class="tilt-card group cursor-pointer rounded-2xl overflow-hidden bg-[#F8F9FA] dark:bg-[#171A24] border border-black/[0.06] dark:border-white/[0.08] hover:shadow-xl">
          <div class="relative aspect-video overflow-hidden bg-black">
            <img src="${item.img}" alt="${item.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-end justify-between p-3">
              <span class="px-2.5 py-1 rounded-full bg-white/95 text-[#111111] text-[11px] font-semibold shadow-sm">Preview 16:9</span>
              <span class="text-[11px] font-semibold text-white/90">#${item.num}</span>
            </div>
          </div>
          ${compact ? '' : `
            <div class="px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <h3 class="font-display font-semibold text-[13px] sm:text-[13.5px] text-[#111111] dark:text-white truncate">${item.title}</h3>
                <p class="text-[11px] sm:text-[11.5px] text-[#666A73] dark:text-[#949BA9] truncate">${item.meta}</p>
              </div>
              <span class="text-[11px] font-semibold text-[#8A909E] shrink-0">#${item.num}</span>
            </div>
          `}
        </article>
      `).join('');

      portfolioGrid.querySelectorAll('[data-filtered-idx]').forEach(card => {
        card.addEventListener('click', () => openModalByFilteredIndex(Number(card.dataset.filteredIdx)));
      });
      attachTiltEffect('#portfolioGrid .tilt-card');

      const shown = shownItems.length;
      vaultCountText.textContent = `Showing ${shown} of ${total} thumbnails`;
      vaultProgressFill.style.width = `${Math.round((shown / total) * 100)}%`;

      const hasMore = shown < total;
      paginationBar.classList.toggle('hidden', !hasMore);
      paginationBar.classList.toggle('flex', hasMore);
      if (hasMore) {
        loadMoreBtn.querySelector('span').textContent = `Load More (${total - shown} left)`;
      }
      if (window.lucide) lucide.createIcons();
    }

    // Vault Controls
    vaultSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      visibleCount = pageSize;
      renderSelectedWork();
    });

    densityButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        gridDensity = Number(btn.dataset.density);
        pageSize = gridDensity === 4 ? 16 : (gridDensity === 2 ? 6 : 12);
        if (visibleCount < pageSize) visibleCount = pageSize;
        densityButtons.forEach(b => {
          const isAct = Number(b.dataset.density) === gridDensity;
          b.className = isAct
            ? 'density-btn px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
            : 'density-btn px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors text-[#666A73] dark:text-[#9DA3B0]';
        });
        renderSelectedWork();
      });
    });

    loadMoreBtn.addEventListener('click', () => { visibleCount += pageSize; renderSelectedWork(); });
    showAllBtn.addEventListener('click', () => { visibleCount = filteredList.length; renderSelectedWork(); });
    resetFiltersBtn.addEventListener('click', () => { searchQuery = ''; vaultSearch.value = ''; visibleCount = pageSize; renderSelectedWork(); });

    // =====================================================
    // FIVERR AUTO-ROTATING 2-SECOND THUMBNAIL SHOWCASE
    // =====================================================
    let fiverrAutoIdx = 0;
    let fiverrAutoTimer = null;
    const fiverrCard = document.getElementById('fiverrCard');
    const fiverrAutoBox = document.getElementById('fiverrAutoBox');
    const fiverrAutoImg = document.getElementById('fiverrAutoImg');
    const fiverrAutoTitle = document.getElementById('fiverrAutoTitle');
    const fiverrAutoMeta = document.getElementById('fiverrAutoMeta');
    const fiverrAutoDots = document.getElementById('fiverrAutoDots');
    const fiverrProgressFill = document.getElementById('fiverrProgressFill');
    const fiverrAutoStatus = document.getElementById('fiverrAutoStatus');

    function restartFiverrProgress() {
      if (!fiverrProgressFill) return;
      fiverrProgressFill.style.animation = 'none';
      void fiverrProgressFill.offsetWidth;
      fiverrProgressFill.style.animation = '';
    }

    function renderFiverrAutoSlide(idx) {
      const slides = THUMBNAIL_ITEMS.slice(0, 8);
      if (!slides.length || !fiverrAutoImg) return;
      fiverrAutoIdx = (idx + slides.length) % slides.length;
      const item = slides[fiverrAutoIdx];

      fiverrAutoImg.style.opacity = '0.25';
      fiverrAutoImg.style.transform = 'perspective(1000px) rotateY(-10deg) scale(0.95)';
      setTimeout(() => {
        fiverrAutoImg.src = item.img;
        fiverrAutoTitle.textContent = item.title;
        fiverrAutoMeta.textContent = item.meta;
        fiverrAutoImg.style.transform = 'perspective(1000px) rotateY(7deg) scale(0.97)';
        requestAnimationFrame(() => {
          fiverrAutoImg.style.opacity = '1';
          fiverrAutoImg.style.transform = 'perspective(1000px) rotateY(0deg) scale(1)';
        });
      }, 170);

      if (fiverrAutoDots) {
        fiverrAutoDots.innerHTML = slides.map((_, i) => `
          <button type="button" data-fdot="${i}" aria-label="Slide ${i + 1}"
            class="h-1.5 rounded-full transition-all duration-300 ${i === fiverrAutoIdx ? 'w-5 bg-[#1DBF73]' : 'w-1.5 bg-white/40 hover:bg-white/75'}"></button>
        `).join('');
        fiverrAutoDots.querySelectorAll('[data-fdot]').forEach(btn => {
          btn.addEventListener('click', () => {
            renderFiverrAutoSlide(Number(btn.dataset.fdot));
            restartFiverrAutoTimer();
          });
        });
      }
      restartFiverrProgress();
    }

    function startFiverrAutoTimer() {
      clearInterval(fiverrAutoTimer);
      fiverrAutoTimer = setInterval(() => {
        renderFiverrAutoSlide(fiverrAutoIdx + 1);
      }, 2000);
    }

    function restartFiverrAutoTimer() {
      startFiverrAutoTimer();
    }

    if (fiverrAutoBox) {
      fiverrAutoBox.addEventListener('mouseenter', () => {
        clearInterval(fiverrAutoTimer);
        if (fiverrProgressFill) fiverrProgressFill.classList.add('fiverr-progress-paused');
        if (fiverrAutoStatus) fiverrAutoStatus.textContent = 'Paused';
      });
      fiverrAutoBox.addEventListener('mouseleave', () => {
        if (fiverrProgressFill) fiverrProgressFill.classList.remove('fiverr-progress-paused');
        if (fiverrAutoStatus) fiverrAutoStatus.textContent = 'Live Reel · 2s';
        startFiverrAutoTimer();
      });
    }

    if (fiverrCard && window.matchMedia('(pointer: fine)').matches) {
      fiverrCard.addEventListener('mousemove', (e) => {
        const rect = fiverrCard.getBoundingClientRect();
        fiverrCard.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
        fiverrCard.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });
    }

    // =====================================================
    // VERTICAL SCROLLING THUMBNAIL REEL HAMBURGER MENU
    // =====================================================
    const sideDrawer = document.getElementById('sideDrawer');
    const sideDrawerBackdrop = document.getElementById('sideDrawerBackdrop');
    const openDrawerBtn = document.getElementById('openDrawerBtn');
    const aboutOpenDrawerBtn = document.getElementById('aboutOpenDrawerBtn');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');
    const drawerThemeBtn = document.getElementById('drawerThemeBtn');
    const reelColUp = document.getElementById('reelColUp');
    const reelColDown = document.getElementById('reelColDown');
    const reelTrackMobile = document.getElementById('reelTrackMobile');

    let reelRendered = false;

    function buildReelCard(item, isMobile) {
      const cls = isMobile
        ? 'group relative shrink-0 w-44 aspect-video rounded-xl overflow-hidden bg-black border border-black/10 dark:border-white/15 shadow-md cursor-pointer'
        : 'group relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-black/10 dark:border-white/15 shadow-lg cursor-pointer';
      return `
        <button type="button" data-reel-open="${item.id}" class="${cls}" aria-label="View ${item.title}">
          <img src="${item.img}" alt="${item.title}" loading="lazy"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
            <span class="font-display font-bold text-[11.5px] text-white truncate">${item.title}</span>
          </div>
        </button>
      `;
    }

    function renderVerticalReelMenu() {
      if (reelRendered || !THUMBNAIL_ITEMS.length) return;
      reelRendered = true;

      const col1 = THUMBNAIL_ITEMS.filter((_, i) => i % 2 === 0).slice(0, 8);
      const col2 = THUMBNAIL_ITEMS.filter((_, i) => i % 2 === 1).slice(0, 8);
      const mobItems = THUMBNAIL_ITEMS.slice(0, 10);

      if (reelColUp) {
        const html1 = col1.map(it => buildReelCard(it, false)).join('');
        reelColUp.innerHTML = html1 + html1; // duplicate for seamless infinite loop
      }
      if (reelColDown) {
        const html2 = col2.map(it => buildReelCard(it, false)).join('');
        reelColDown.innerHTML = html2 + html2;
      }
      if (reelTrackMobile) {
        const htmlM = mobItems.map(it => buildReelCard(it, true)).join('');
        reelTrackMobile.innerHTML = htmlM + htmlM;
      }

      sideDrawer.querySelectorAll('[data-reel-open]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = Number(btn.dataset.reelOpen);
          closeDrawer();
          setTimeout(() => openModalById(id), 180);
        });
      });
    }

    let drawerCloseTimer = null;
    function openDrawer() {
      clearTimeout(drawerCloseTimer);
      renderVerticalReelMenu();
      sideDrawer.classList.remove('hidden', 'opacity-0');
      sideDrawer.setAttribute('aria-hidden', 'false');
      openDrawerBtn.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      const dock = document.getElementById('quickHireDock');
      if (dock) dock.classList.remove('dock-visible');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          sideDrawer.classList.add('menu-open');
        });
      });
    }

    function closeDrawer() {
      sideDrawer.classList.remove('menu-open');
      openDrawerBtn.classList.remove('is-open');
      clearTimeout(drawerCloseTimer);
      drawerCloseTimer = setTimeout(() => {
        sideDrawer.classList.add('hidden');
        sideDrawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }, 420);
    }

    openDrawerBtn.addEventListener('click', () => {
      if (sideDrawer.classList.contains('hidden')) openDrawer();
      else closeDrawer();
    });
    if (aboutOpenDrawerBtn) aboutOpenDrawerBtn.addEventListener('click', openDrawer);
    closeDrawerBtn.addEventListener('click', closeDrawer);
    sideDrawerBackdrop.addEventListener('click', closeDrawer);
    if (drawerThemeBtn) drawerThemeBtn.addEventListener('click', () => document.getElementById('themeToggle').click());
    document.querySelectorAll('.drawer-link').forEach(link => link.addEventListener('click', closeDrawer));

    document.querySelectorAll('[data-drawer-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchCategory(btn.dataset.drawerCat);
        closeDrawer();
        const workEl = document.getElementById('work');
        if (workEl) workEl.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Lightbox Modal + YouTube Feed Preview
    const lightboxModal = document.getElementById('lightboxModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const prevModalBtn = document.getElementById('prevModalBtn');
    const nextModalBtn = document.getElementById('nextModalBtn');
    const ytPreviewToggle = document.getElementById('ytPreviewToggle');
    const ytToggleLabel = document.getElementById('ytToggleLabel');
    const standardPreview = document.getElementById('standardPreview');
    const ytFeedPreview = document.getElementById('ytFeedPreview');

    function openModalById(id) {
      if (activeCategory !== 'thumbnail') switchCategory('thumbnail');
      const idx = filteredList.findIndex(item => item.id === id);
      openModalByFilteredIndex(Math.max(0, idx));
    }

    function openModalByFilteredIndex(idx) {
      if (!filteredList.length) return;
      currentModalIdx = idx;
      ytPreviewActive = false;
      updateModal();
      lightboxModal.classList.remove('hidden');
      lightboxModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      lightboxModal.classList.add('hidden');
      lightboxModal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    function updateModal() {
      const item = filteredList[currentModalIdx];
      if (!item) return;
      document.getElementById('modalCounter').textContent = `${currentModalIdx + 1} / ${filteredList.length}`;
      document.getElementById('modalChannel').textContent = item.meta;
      document.getElementById('modalImg').src = item.img;
      document.getElementById('ytModalImg').src = item.img;
      document.getElementById('modalTitle').textContent = item.title;
      document.getElementById('modalDesc').textContent = item.note;
      document.getElementById('ytVideoTitle').textContent = item.title;
      document.getElementById('ytChannelMeta').textContent = `${item.meta} · Rehmat Ali`;
      document.getElementById('modalOrderBtn').href = FIVERR_URL;
      syncPreviewMode();
    }

    function syncPreviewMode() {
      if (ytPreviewActive) {
        standardPreview.classList.add('hidden');
        ytFeedPreview.classList.remove('hidden');
        ytToggleLabel.textContent = 'Full Size View';
      } else {
        standardPreview.classList.remove('hidden');
        ytFeedPreview.classList.add('hidden');
        ytToggleLabel.textContent = 'YouTube Feed Preview';
      }
    }

    ytPreviewToggle.addEventListener('click', () => { ytPreviewActive = !ytPreviewActive; syncPreviewMode(); });
    closeModalBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    prevModalBtn.addEventListener('click', () => { currentModalIdx = (currentModalIdx - 1 + filteredList.length) % filteredList.length; ytPreviewActive = false; updateModal(); });
    nextModalBtn.addEventListener('click', () => { currentModalIdx = (currentModalIdx + 1) % filteredList.length; ytPreviewActive = false; updateModal(); });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!lightboxModal.classList.contains('hidden')) closeModal();
        if (!sideDrawer.classList.contains('hidden')) closeDrawer();
      }
      if (!lightboxModal.classList.contains('hidden')) {
        if (e.key === 'ArrowLeft') prevModalBtn.click();
        if (e.key === 'ArrowRight') nextModalBtn.click();
      }
    });

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;
    try { if (localStorage.getItem('rehmat-theme') === 'dark') htmlEl.classList.add('dark'); } catch (e) {}
    themeToggle.addEventListener('click', () => {
      htmlEl.classList.toggle('dark');
      try { localStorage.setItem('rehmat-theme', htmlEl.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
    });

    // Toast & Clipboard Utility
    const toast = document.getElementById('toast');
    let toastTimer = null;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.remove('opacity-0', 'translate-y-3');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.add('opacity-0', 'translate-y-3'), 2400);
    }

    function copyText(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
      } else {
        fallbackCopy(text, successMsg);
      }
    }

    function fallbackCopy(text, successMsg) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast(successMsg); } catch (e) { showToast(text); }
      document.body.removeChild(ta);
    }

    document.getElementById('copyEmailBtn').addEventListener('click', () => copyText(CONTACT_EMAIL, 'Copied rehmatiics@gmail.com to clipboard'));
    document.getElementById('drawerCopyEmailBtn').addEventListener('click', () => copyText(CONTACT_EMAIL, 'Copied rehmatiics@gmail.com to clipboard'));

    // Scroll Reveal
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.1 });
      revealEls.forEach(el => observer.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('visible'));
    }

    
    // =====================================================
    // CREATIVE MOUSE CURSOR, AURA, RIPPLE & HERO PARTICLES
    // =====================================================
    function initCreativeMouseFX() {
      if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const dot = document.getElementById('studioCursorDot');
      const ring = document.getElementById('studioCursorRing');
      const label = document.getElementById('studioCursorLabel');
      const aura = document.getElementById('cursorAura');
      if (!dot || !ring || !aura) return;

      let mx = -200, my = -200;
      let rx = -200, ry = -200;
      let ax = -500, ay = -500;
      let visible = false;

      window.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!visible) {
          visible = true;
          dot.style.opacity = '1';
          ring.style.opacity = '1';
          aura.style.opacity = '1';
        }
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;

        const target = e.target;
        const isThumb = target && target.closest('.fan-thumb, .thumb-card, #fiverrAutoBox, [data-reel-open]');
        const isLink = target && target.closest('a, button, input');

        if (isThumb) {
          ring.classList.add('cursor-hover-view');
          ring.classList.remove('cursor-hover-link');
          if (label) label.textContent = 'VIEW';
        } else if (isLink) {
          ring.classList.add('cursor-hover-link');
          ring.classList.remove('cursor-hover-view');
          if (label) label.textContent = '';
        } else {
          ring.classList.remove('cursor-hover-link', 'cursor-hover-view');
          if (label) label.textContent = '';
        }
      });

      document.addEventListener('mouseleave', () => {
        visible = false;
        dot.style.opacity = '0';
        ring.style.opacity = '0';
        aura.style.opacity = '0';
      });

      window.addEventListener('mousedown', (e) => {
        const rip = document.createElement('span');
        rip.className = 'cursor-click-ripple';
        rip.style.left = `${e.clientX}px`;
        rip.style.top = `${e.clientY}px`;
        document.body.appendChild(rip);
        setTimeout(() => rip.remove(), 560);
      });

      function animateCursor() {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ax += (mx - 230 - ax) * 0.08;
        ay += (my - 230 - ay) * 0.08;
        ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        aura.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0)`;
        requestAnimationFrame(animateCursor);
      }
      requestAnimationFrame(animateCursor);
    }

    function initHeroSparkCanvas() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const canvas = document.getElementById('heroSparkCanvas');
      const heroSec = document.getElementById('top');
      if (!canvas || !heroSec) return;
      const ctx = canvas.getContext('2d');
      let w = 0, h = 0;
      let pointer = { x: -999, y: -999 };
      const count = window.innerWidth < 768 ? 22 : 42;
      const particles = [];

      function resize() {
        w = canvas.width = heroSec.offsetWidth;
        h = canvas.height = heroSec.offsetHeight;
      }
      resize();
      window.addEventListener('resize', resize);

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: Math.random() * 2 + 1.1,
          hue: i % 3 === 0 ? '37, 99, 235' : (i % 3 === 1 ? '29, 191, 115' : '245, 158, 11')
        });
      }

      heroSec.addEventListener('mousemove', (e) => {
        const rect = heroSec.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      });
      heroSec.addEventListener('mouseleave', () => { pointer.x = -999; pointer.y = -999; });

      function draw() {
        ctx.clearRect(0, 0, w, h);
        const isDark = document.documentElement.classList.contains('dark');
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            p.x += (dx / dist) * 1.4;
            p.y += (dy / dist) * 1.4;
          }
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue}, ${isDark ? 0.55 : 0.35})`;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const d2 = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (d2 < 115) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(37, 99, 235, ${(1 - d2 / 115) * (isDark ? 0.16 : 0.09)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    }

    
    // =====================================================
    // 1-SECOND STUDIO PRELOADER & SMART QUICK HIRE DOCK
    // =====================================================
    function initStudioPreloader() {
      const preloader = document.getElementById('studioPreloader');
      const colorLayer = document.getElementById('fillColorReveal');
      const scanLine = document.getElementById('fillScanLine');
      const pctText = document.getElementById('fillPctText');
      if (!preloader) return;

      const start = performance.now();
      const duration = 1280; // Smooth 1.28s desaturated -> full-color fill-up

      function tick(now) {
        const raw = Math.min(1, (now - start) / duration);
        // Smooth easeInOutCubic so fill accelerates cleanly and lands crisply at 100%
        const eased = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
        const pct = eased * 100;
        const rightInset = (100 - pct).toFixed(2);

        if (colorLayer) {
          colorLayer.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
          colorLayer.style.webkitClipPath = `inset(0 ${rightInset}% 0 0)`;
        }
        if (scanLine) {
          scanLine.style.left = `${pct.toFixed(2)}%`;
          if (raw >= 0.98) scanLine.style.opacity = '0';
        }
        if (pctText) {
          pctText.textContent = `${Math.round(pct)}%`;
        }

        if (raw < 1) {
          requestAnimationFrame(tick);
        } else {
          // Brief 220ms hold on the 100% full-color thumbnail before shutters open!
          setTimeout(() => {
            preloader.classList.add('preloader-done');
            setTimeout(() => { preloader.style.display = 'none'; }, 750);
          }, 220);
        }
      }
      requestAnimationFrame(tick);
    }

    function initQuickHireDock() {
      const dock = document.getElementById('quickHireDock');
      const dockEmail = document.getElementById('copyEmailBtn');
      const footerEl = document.getElementById('contact');
      if (!dock) return;

      if (dockEmail) {
        dockEmail.addEventListener('click', () => copyText(CONTACT_EMAIL, 'Copied rehmatiics@gmail.com to clipboard'));
      }

      function updateDockVisibility() {
        const y = window.scrollY || document.documentElement.scrollTop;
        const menuOpen = sideDrawer && !sideDrawer.classList.contains('hidden');
        const modalOpen = lightboxModal && !lightboxModal.classList.contains('hidden');
        let nearFooter = false;
        if (footerEl) {
          const rect = footerEl.getBoundingClientRect();
          nearFooter = rect.top < window.innerHeight - 80;
        }
        if (y > 180 && !nearFooter && !menuOpen && !modalOpen) {
          dock.classList.add('dock-visible');
        } else {
          dock.classList.remove('dock-visible');
        }
      }

      window.addEventListener('scroll', updateDockVisibility, { passive: true });
      window.addEventListener('resize', updateDockVisibility, { passive: true });
      updateDockVisibility();
    }

    // Init
    renderHeroDeck();
    renderCategoryTabs();
    renderSelectedWork();
    runCountUps();
    attachTiltEffect('#about .tilt-card, .tilt-3d-card, .toolkit-3d-badge');
    initHero3DParallax();
    initMagneticButtons();
    initCreativeMouseFX();
    initHeroSparkCanvas();
    initStudioPreloader();
    initQuickHireDock();
    if (window.lucide) lucide.createIcons();
