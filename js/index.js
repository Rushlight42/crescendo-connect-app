/**
 * Landing Page Interactions
 */
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initResponsiveLogoText();
  renderAdvantages();
  renderCourses();
  renderTeachers();
  initTestimonials();
  renderContactInfo();
  initContactForm();
});

/* ---- Mobile Menu ---- */
function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');
  const iconOpen = document.getElementById('menuIconOpen');
  const iconClose = document.getElementById('menuIconClose');
  if (!toggle || !menu) return;

  let isOpen = false;
  toggle.addEventListener('click', () => {
    isOpen = !isOpen;
    menu.classList.toggle('open', isOpen);
    if (iconOpen) iconOpen.style.display = isOpen ? 'none' : 'block';
    if (iconClose) iconClose.style.display = isOpen ? 'block' : 'none';
    toggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      isOpen = false;
      menu.classList.remove('open');
      if (iconOpen) iconOpen.style.display = 'block';
      if (iconClose) iconClose.style.display = 'none';
    });
  });
}

/* ---- Responsive logo text ---- */
function initResponsiveLogoText() {
  const logoText = document.querySelector('.navbar-logo-text');
  if (!logoText) return;
  function update() {
    logoText.style.display = window.innerWidth >= 640 ? 'block' : 'none';
  }
  update();
  window.addEventListener('resize', update);
}

/* ---- Hero responsive title ---- */
(function() {
  const title = document.getElementById('heroTitle');
  if (!title) return;
  function update() {
    const w = window.innerWidth;
    if (w >= 1024) title.style.fontSize = '4.5rem';
    else if (w >= 768) title.style.fontSize = '3.75rem';
    else if (w >= 640) title.style.fontSize = '3rem';
    else title.style.fontSize = '2.25rem';
  }
  update();
  window.addEventListener('resize', update);

  // Also make hero CTA buttons row on sm+
  const ctaWrap = title.parentElement.querySelector('[style*="flex-direction:column"][style*="gap:1rem"]');
  if (ctaWrap) {
    function updateCta() {
      ctaWrap.style.flexDirection = window.innerWidth >= 640 ? 'row' : 'column';
    }
    updateCta();
    window.addEventListener('resize', updateCta);
  }
})();

/* ---- Advantages ---- */
function renderAdvantages() {
  const grid = document.getElementById('advantagesGrid');
  if (!grid) return;

  const items = [
    { icon: Icons.users, title: 'Индивидуальный подход', desc: 'Каждый урок адаптируется под ваш уровень, цели и темп обучения' },
    { icon: Icons.award, title: 'Лучшие педагоги', desc: 'Наши преподаватели — выпускники консерваторий с многолетним опытом' },
    { icon: Icons.calendar, title: 'Гибкое расписание', desc: 'Занимайтесь в удобное время — утром, днём или вечером' },
    { icon: Icons.sparkles, title: 'Современные методики', desc: 'Сочетаем классическую школу с инновационными подходами' },
  ];

  grid.innerHTML = items.map((item, i) => `
    <div class="card-interactive animate-fade-in" style="padding:2rem;border-radius:1rem;position:relative;animation-delay:${i * 0.1}s;overflow:hidden;">
      <div style="position:relative;z-index:10;">
        <div style="width:3.5rem;height:3.5rem;border-radius:0.75rem;background:linear-gradient(135deg,hsl(var(--primary)/0.2),hsl(var(--accent)/0.2));display:flex;align-items:center;justify-content:center;margin-bottom:1.5rem;color:hsl(var(--primary));">
          ${item.icon()}
        </div>
        <h3 class="font-display" style="font-size:1.25rem;font-weight:600;margin-bottom:0.75rem;color:hsl(var(--foreground));">${item.title}</h3>
        <p style="color:hsl(var(--muted-foreground));line-height:1.625;">${item.desc}</p>
      </div>
      <div style="position:absolute;top:1rem;right:1rem;font-size:2.25rem;color:hsl(var(--primary)/0.1);opacity:0;">&#9834;</div>
    </div>
  `).join('');
}

/* ---- Courses Section ---- */
function renderCourses() {
  const grid = document.getElementById('coursesGrid');
  if (!grid) return;

  const courses = [
    { title: 'Гитара', desc: 'Акустическая и электрогитара для всех уровней', image: '/assets/course-guitar.jpg', rating: 4.9, students: 234, duration: 'от 45 мин', price: 'от 2 500 ₽', popular: true },
    { title: 'Фортепиано', desc: 'Классика и современные направления', image: '/assets/course-piano.jpg', rating: 4.8, students: 312, duration: 'от 60 мин', price: 'от 3 000 ₽', popular: true },
    { title: 'Вокал', desc: 'Постановка голоса, эстрадный и академический', image: '/assets/course-vocal.jpg', rating: 4.9, students: 189, duration: 'от 45 мин', price: 'от 2 800 ₽', popular: false },
    { title: 'Скрипка', desc: 'Классическая школа и современные техники', image: '/assets/course-violin.jpg', rating: 4.7, students: 98, duration: 'от 60 мин', price: 'от 3 200 ₽', popular: false },
  ];

  grid.innerHTML = courses.map((c, i) => `
    <div class="card-interactive" style="overflow:hidden;border-radius:var(--radius);animation-delay:${i * 0.1}s;" class="animate-fade-in">
      <div style="position:relative;height:12rem;overflow:hidden;">
        <img src="${c.image}" alt="${c.title}" style="width:100%;height:100%;object-fit:cover;transition:transform 0.5s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'" />
        <div style="position:absolute;inset:0;background:linear-gradient(to top,hsl(var(--card)),transparent);"></div>
        ${c.popular ? '<div style="position:absolute;top:0.75rem;left:0.75rem;padding:0.25rem 0.75rem;background:hsl(var(--primary));color:hsl(var(--primary-foreground));font-size:0.75rem;font-weight:500;border-radius:9999px;">Популярное</div>' : ''}
        <div style="position:absolute;top:0.75rem;right:0.75rem;display:flex;align-items:center;gap:0.25rem;padding:0.25rem 0.5rem;background:hsl(var(--background)/0.8);backdrop-filter:blur(4px);border-radius:9999px;">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="hsl(var(--primary))" stroke="hsl(var(--primary))" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <span style="font-size:0.75rem;font-weight:500;color:hsl(var(--foreground));">${c.rating}</span>
        </div>
      </div>
      <div style="padding:1rem 1.5rem 1.5rem;">
        <h3 class="font-display" style="font-size:1.25rem;font-weight:600;margin-bottom:0.5rem;color:hsl(var(--foreground));">${c.title}</h3>
        <p style="color:hsl(var(--muted-foreground));font-size:0.875rem;margin-bottom:1rem;">${c.desc}</p>
        <div style="display:flex;align-items:center;gap:1rem;font-size:0.75rem;color:hsl(var(--muted-foreground));margin-bottom:1rem;">
          <span style="display:flex;align-items:center;gap:0.25rem;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>${c.students} учеников</span>
          <span style="display:flex;align-items:center;gap:0.25rem;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${c.duration}</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:1rem;border-top:1px solid hsl(var(--border));">
          <span class="font-display" style="font-size:1.125rem;font-weight:600;color:hsl(var(--primary));">${c.price}</span>
          <a href="/courses.html" class="btn btn-ghost btn-sm">Подробнее <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
        </div>
      </div>
    </div>
  `).join('');
}

/* ---- Teachers ---- */
function renderTeachers() {
  const grid = document.getElementById('teachersGrid');
  if (!grid) return;

  const teachers = [
    { name: 'Александр Морозов', instrument: 'Фортепиано', experience: '15 лет', rating: 4.9, avatar: 'АМ', bio: 'Выпускник Московской консерватории. Лауреат международных конкурсов.' },
    { name: 'Мария Светлова', instrument: 'Вокал', experience: '12 лет', rating: 4.9, avatar: 'МС', bio: 'Солистка Мариинского театра. Работала с ведущими мировыми дирижёрами.' },
    { name: 'Игорь Волков', instrument: 'Гитара', experience: '10 лет', rating: 4.8, avatar: 'ИВ', bio: 'Участник группы «Ария». Мастер акустической и электрогитары.' },
    { name: 'Елена Красина', instrument: 'Скрипка', experience: '18 лет', rating: 4.9, avatar: 'ЕК', bio: 'Концертмейстер Национального симфонического оркестра.' },
  ];

  grid.innerHTML = teachers.map((t, i) => `
    <div class="card-interactive animate-fade-in" style="text-align:center;overflow:hidden;border-radius:var(--radius);animation-delay:${i * 0.1}s;">
      <div style="padding:2rem 1.5rem 1.5rem;">
        <div style="position:relative;width:6rem;height:6rem;margin:0 auto 1.5rem;">
          <div style="width:100%;height:100%;border-radius:9999px;background:var(--gradient-accent);padding:2px;">
            <div style="width:100%;height:100%;border-radius:9999px;background:hsl(var(--card));display:flex;align-items:center;justify-content:center;">
              <span class="font-display text-gradient" style="font-size:1.5rem;font-weight:700;">${t.avatar}</span>
            </div>
          </div>
          <div style="position:absolute;bottom:-0.25rem;right:-0.25rem;width:2rem;height:2rem;border-radius:9999px;background:hsl(var(--primary));display:flex;align-items:center;justify-content:center;box-shadow:0 4px 6px rgb(0 0 0/0.3);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary-foreground))" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
          </div>
        </div>
        <h3 class="font-display" style="font-size:1.125rem;font-weight:600;margin-bottom:0.25rem;color:hsl(var(--foreground));">${t.name}</h3>
        <p style="color:hsl(var(--primary));font-weight:500;font-size:0.875rem;margin-bottom:0.5rem;">${t.instrument}</p>
        <p style="color:hsl(var(--muted-foreground));font-size:0.875rem;margin-bottom:1rem;">${t.bio}</p>
        <div style="display:flex;align-items:center;justify-content:center;gap:1rem;padding-top:1rem;border-top:1px solid hsl(var(--border)/0.5);font-size:0.875rem;">
          <span style="display:flex;align-items:center;gap:0.25rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="hsl(var(--primary))" stroke="hsl(var(--primary))" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span style="font-weight:500;color:hsl(var(--foreground));">${t.rating}</span>
          </span>
          <span style="color:hsl(var(--muted-foreground));">Опыт: ${t.experience}</span>
        </div>
      </div>
    </div>
  `).join('');
}

/* ---- Testimonials ---- */
function initTestimonials() {
  const contentEl = document.getElementById('testimonialContent');
  const dotsEl = document.getElementById('testimonialDots');
  const sideEl = document.getElementById('testimonialSideCards');
  if (!contentEl || !dotsEl) return;

  const testimonials = [
    { name: 'Анна Петрова', role: 'Ученица по вокалу', avatar: 'А', rating: 5, text: 'За полгода занятий я научилась петь так, как мечтала всю жизнь. Преподаватель нашла подход именно ко мне и помогла раскрыть голос. Очень благодарна школе!' },
    { name: 'Михаил Козлов', role: 'Ученик по гитаре', avatar: 'М', rating: 5, text: 'Пришёл с нуля, а через 3 месяца уже играю любимые песни. Атмосфера в школе потрясающая, преподаватели — настоящие профессионалы своего дела.' },
    { name: 'Елена Смирнова', role: 'Мама ученика', avatar: 'Е', rating: 5, text: 'Мой сын занимается на фортепиано уже год. Прогресс невероятный! Педагог умеет заинтересовать ребёнка и сделать обучение увлекательным.' },
    { name: 'Дмитрий Волков', role: 'Ученик по скрипке', avatar: 'Д', rating: 5, text: 'В 35 лет решил осуществить детскую мечту — научиться играть на скрипке. Благодаря терпению преподавателя и индивидуальному подходу это стало реальностью.' },
  ];

  let activeIndex = 0;
  let isAnimating = false;

  function renderActive() {
    const t = testimonials[activeIndex];
    const stars = Array.from({ length: t.rating }, () =>
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="hsl(var(--primary))" stroke="hsl(var(--primary))" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
    ).join('');

    contentEl.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.25rem;margin-bottom:1.5rem;">${stars}</div>
      <blockquote style="font-size:1.25rem;line-height:1.625;margin-bottom:2rem;font-weight:300;color:hsl(var(--foreground));">"${t.text}"</blockquote>
      <div style="display:flex;align-items:center;gap:1rem;">
        <div style="width:3.5rem;height:3.5rem;border-radius:9999px;background:var(--gradient-accent);display:flex;align-items:center;justify-content:center;font-size:1.125rem;font-weight:600;color:hsl(var(--primary-foreground));">${t.avatar}</div>
        <div>
          <div class="font-display" style="font-size:1.125rem;font-weight:600;color:hsl(var(--foreground));">${t.name}</div>
          <div style="color:hsl(var(--muted-foreground));">${t.role}</div>
        </div>
      </div>
    `;

    // Dots
    dotsEl.innerHTML = testimonials.map((_, i) =>
      `<button class="testimonial-dot${i === activeIndex ? ' active' : ''}" data-index="${i}" aria-label="Отзыв ${i + 1}"></button>`
    ).join('');

    dotsEl.querySelectorAll('.testimonial-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.index);
        if (idx !== activeIndex && !isAnimating) goTo(idx);
      });
    });

    // Side cards (desktop)
    if (sideEl) {
      const others = testimonials.filter((_, i) => i !== activeIndex).slice(0, 2);
      sideEl.innerHTML = others.map(o => {
        const origIdx = testimonials.indexOf(o);
        return `
          <div class="testimonial-side-card" data-index="${origIdx}">
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <div style="width:2.5rem;height:2.5rem;border-radius:9999px;background:hsl(var(--secondary));display:flex;align-items:center;justify-content:center;font-size:0.875rem;font-weight:600;color:hsl(var(--foreground));">${o.avatar}</div>
              <div>
                <div style="font-weight:500;font-size:0.875rem;color:hsl(var(--foreground));">${o.name}</div>
                <div style="font-size:0.75rem;color:hsl(var(--muted-foreground));">${o.role}</div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      sideEl.querySelectorAll('.testimonial-side-card').forEach(card => {
        card.addEventListener('click', () => {
          const idx = parseInt(card.dataset.index);
          if (idx !== activeIndex && !isAnimating) goTo(idx);
        });
      });

      // Show on lg
      function updateSideVisibility() {
        sideEl.style.display = window.innerWidth >= 1024 ? 'grid' : 'none';
      }
      updateSideVisibility();
      window.addEventListener('resize', updateSideVisibility);
    }
  }

  function goTo(idx) {
    isAnimating = true;
    contentEl.classList.add('testimonial-content', 'fading');
    setTimeout(() => {
      activeIndex = idx;
      renderActive();
      contentEl.classList.remove('fading');
      isAnimating = false;
    }, 300);
  }

  renderActive();

  // Auto-rotate
  setInterval(() => {
    if (!isAnimating) {
      goTo((activeIndex + 1) % testimonials.length);
    }
  }, 5000);

  // Make testimonial text responsive
  function updateTestimonialSize() {
    const bq = contentEl.querySelector('blockquote');
    if (bq) bq.style.fontSize = window.innerWidth >= 768 ? '1.5rem' : '1.25rem';
  }
  updateTestimonialSize();
  window.addEventListener('resize', updateTestimonialSize);
}

/* ---- Contact Info ---- */
function renderContactInfo() {
  const container = document.getElementById('contactInfo');
  if (!container) return;

  const items = [
    { icon: Icons.mapPin, label: 'Адрес', value: 'Москва, ул. Тверская, д. 12' },
    { icon: Icons.phone, label: 'Телефон', value: '+7 (495) 123-45-67' },
    { icon: Icons.mail, label: 'Email', value: 'info@harmonia-music.ru' },
    { icon: Icons.clock, label: 'Часы работы', value: 'Пн-Вс: 09:00 - 21:00' },
  ];

  container.innerHTML = items.map(item => `
    <div style="display:flex;align-items:flex-start;gap:1rem;padding:1rem;border-radius:0.75rem;background:hsl(var(--card)/0.5);border:1px solid hsl(var(--border)/0.5);transition:border-color 0.2s;" onmouseover="this.style.borderColor='hsl(var(--primary)/0.3)'" onmouseout="this.style.borderColor='hsl(var(--border)/0.5)'">
      <div style="width:3rem;height:3rem;border-radius:0.5rem;background:hsl(var(--primary)/0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:hsl(var(--primary));">
        ${item.icon()}
      </div>
      <div>
        <div style="font-size:0.875rem;color:hsl(var(--muted-foreground));margin-bottom:0.25rem;">${item.label}</div>
        <div style="font-weight:500;color:hsl(var(--foreground));">${item.value}</div>
      </div>
    </div>
  `).join('');
}

/* ---- Contact Form ---- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    Toast.show({ title: 'Заявка отправлена!', description: 'Мы свяжемся с вами в ближайшее время' });
    form.reset();
  });
}
